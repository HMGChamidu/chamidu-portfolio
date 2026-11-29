import { NextResponse } from 'next/server';

import {
  BRANCH,
  REPO,
  WORKFLOW_FILE,
  type BuildState,
  type StatusPayload,
} from '../../lib/status';

// GET handlers are dynamic by default in Next 15. The GitHub calls below are
// cached explicitly with `revalidate`, so GitHub is not hit on every request.

const GITHUB_API = 'https://api.github.com';

type GitHubCommit = {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    committer: { date?: string } | null;
  };
};

type GitHubRun = {
  status: string | null;
  conclusion: string | null;
  html_url: string;
  updated_at: string;
};

class GitHubError extends Error {
  status: number;

  constructor(status: number) {
    super(`GitHub API responded with ${status}`);
    this.status = status;
  }
}

async function github<T>(path: string): Promise<T> {
  const token = process.env.GH_STATUS_TOKEN;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'chamidu-portfolio-status',
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  // Without a token GitHub allows only 60 requests per hour per IP, so cache longer.
  const response = await fetch(`${GITHUB_API}${path}`, {
    headers,
    next: { revalidate: token ? 60 : 300 },
  });

  if (!response.ok) throw new GitHubError(response.status);
  return (await response.json()) as T;
}

function toBuildState(run: GitHubRun | undefined): BuildState {
  if (!run) return 'none';
  if (run.status !== 'completed') return 'running';

  switch (run.conclusion) {
    case 'success':
      return 'passing';
    case 'failure':
    case 'timed_out':
    case 'startup_failure':
      return 'failing';
    case 'cancelled':
      return 'cancelled';
    default:
      return 'unknown';
  }
}

function firstLine(message: string): string {
  const line = (message.split('\n')[0] ?? '').trim();
  return line.length > 72 ? `${line.slice(0, 69)}...` : line;
}

export async function GET() {
  const [commitResult, runResult] = await Promise.allSettled([
    github<GitHubCommit[]>(`/repos/${REPO}/commits?sha=${BRANCH}&per_page=1`),
    github<{ workflow_runs: GitHubRun[] }>(
      `/repos/${REPO}/actions/workflows/${WORKFLOW_FILE}/runs?branch=${BRANCH}&event=push&per_page=1`,
    ),
  ]);

  const latestCommit: GitHubCommit | undefined =
    commitResult.status === 'fulfilled' ? commitResult.value[0] : undefined;

  let build: StatusPayload['build'] = null;

  if (runResult.status === 'fulfilled') {
    const run: GitHubRun | undefined = runResult.value.workflow_runs[0];
    build = {
      state: toBuildState(run),
      url: run?.html_url ?? null,
      at: run?.updated_at ?? null,
    };
  } else if (runResult.reason instanceof GitHubError && runResult.reason.status === 404) {
    // The workflow file does not exist on the default branch yet.
    build = { state: 'none', url: null, at: null };
  }

  const payload: StatusPayload = {
    ok: commitResult.status === 'fulfilled' || runResult.status === 'fulfilled',
    checkedAt: new Date().toISOString(),
    build,
    commit: latestCommit
      ? {
          sha: latestCommit.sha.slice(0, 7),
          message: firstLine(latestCommit.commit.message),
          url: latestCommit.html_url,
          at: latestCommit.commit.committer?.date ?? null,
        }
      : null,
    deploy: {
      // BUILD_TIME is set in next.config.ts and inlined once per build.
      at: process.env.BUILD_TIME ?? null,
      // Vercel exposes the deployed commit when the project is connected to Git.
      sha: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
    },
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': payload.ok
        ? 'public, s-maxage=60, stale-while-revalidate=300'
        : 'public, s-maxage=10',
    },
  });
}
