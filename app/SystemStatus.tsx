'use client';

import { useEffect, useState, type ReactNode } from 'react';

import { REPO_URL, type BuildState, type StatusPayload } from './lib/status';
import './SystemStatus.css';

const REFRESH_MS = 60_000;

type View = 'loading' | 'operational' | 'degraded' | 'unavailable';

const HEADLINE: Record<View, string> = {
  loading: 'Checking systems…',
  operational: 'All systems operational',
  degraded: 'Site online, build failing',
  unavailable: 'Status unavailable',
};

const BUILD_LABEL: Record<BuildState, string> = {
  passing: 'Build passing',
  failing: 'Build failing',
  running: 'Build running',
  cancelled: 'Build cancelled',
  none: 'No builds yet',
  unknown: 'Build unknown',
};

const BUILD_GLYPH: Record<BuildState, string> = {
  passing: '✓',
  failing: '✕',
  running: '●',
  cancelled: '–',
  none: '–',
  unknown: '–',
};

function timeAgo(iso: string | null | undefined): string | null {
  if (!iso) return null;

  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return null;

  const seconds = Math.max(0, Math.round((Date.now() - then) / 1000));
  if (seconds < 60) return 'just now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 60) return `${days}d ago`;

  return `${Math.floor(days / 30)}mo ago`;
}

function fullDate(iso: string | null | undefined): string | null {
  if (!iso) return null;

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
}

function getView(data: StatusPayload | null, failed: boolean): View {
  if (!data) return failed ? 'unavailable' : 'loading';
  if (!data.ok) return 'unavailable';
  return data.build?.state === 'failing' ? 'degraded' : 'operational';
}

function Item({
  href,
  title,
  className = '',
  children,
}: {
  href?: string | null;
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  if (href) {
    return (
      <a
        className={`sys-item sys-link ${className}`}
        href={href}
        target="_blank"
        rel="noreferrer"
        title={title}
      >
        {children}
        <span className="arrow" aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <span className={`sys-item ${className}`} title={title}>
      {children}
    </span>
  );
}

export function StatusStrip({ data, failed }: { data: StatusPayload | null; failed: boolean }) {
  const view = getView(data, failed);
  const build = data?.build ?? null;
  const commit = data?.commit ?? null;
  const deployedAgo = timeAgo(data?.deploy.at);

  const deployDate = fullDate(data?.deploy.at);
  const deployTitle = deployDate
    ? `Deployed ${deployDate}${data?.deploy.sha ? ` from commit ${data.deploy.sha}` : ''}`
    : undefined;

  const commitDate = commit ? fullDate(commit.at) : null;
  const commitTitle = commit
    ? `Latest commit on main${commitDate ? `, ${commitDate}` : ''}. Opens GitHub.`
    : undefined;

  return (
    <div className="sys-wrap section-shell">
      <div
        className={`sys-strip sys-${view}`}
        role="region"
        aria-label="Live site status"
        aria-busy={view === 'loading'}
      >
        <span
          className="sys-item sys-headline"
          role="status"
          title={
            view === 'unavailable'
              ? 'Could not reach GitHub. The strip retries every minute.'
              : undefined
          }
        >
          <i className="sys-dot" aria-hidden="true" />
          {HEADLINE[view]}
        </span>

        {build && build.state !== 'unknown' && (
          <Item
            href={build.url}
            title="Open the latest GitHub Actions run"
            className={`sys-build sys-build-${build.state}`}
          >
            <b aria-hidden="true">{BUILD_GLYPH[build.state]}</b>
            {BUILD_LABEL[build.state]}
          </Item>
        )}

        {deployedAgo && <Item title={deployTitle}>Deployed {deployedAgo}</Item>}

        {commit && (
          <Item href={commit.url} title={commitTitle} className="sys-commit">
            <code>{commit.sha}</code>
            <span className="sys-commit-msg">{commit.message}</span>
          </Item>
        )}

        <span className="sys-spacer" aria-hidden="true" />

        <Item href={REPO_URL} title="Read the source of this site on GitHub" className="sys-source">
          View source
        </Item>
      </div>
    </div>
  );
}

export default function SystemStatus() {
  const [data, setData] = useState<StatusPayload | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await fetch('/api/status', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Status request failed: ${response.status}`);

        const payload = (await response.json()) as StatusPayload;
        if (active) {
          setData(payload);
          setFailed(false);
        }
      } catch {
        if (active) setFailed(true);
      }
    };

    void load();

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void load();
    }, REFRESH_MS);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  return <StatusStrip data={data} failed={failed} />;
}
