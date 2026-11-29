export const REPO = 'HMGChamidu/chamidu-portfolio';
export const REPO_URL = `https://github.com/${REPO}`;
export const BRANCH = 'main';
export const WORKFLOW_FILE = 'ci.yml';

export type BuildState =
  | 'passing'
  | 'failing'
  | 'running'
  | 'cancelled'
  | 'none'
  | 'unknown';

export type StatusPayload = {
  ok: boolean;
  checkedAt: string;
  build: {
    state: BuildState;
    url: string | null;
    at: string | null;
  } | null;
  commit: {
    sha: string;
    message: string;
    url: string;
    at: string | null;
  } | null;
  deploy: {
    at: string | null;
    sha: string | null;
  };
};
