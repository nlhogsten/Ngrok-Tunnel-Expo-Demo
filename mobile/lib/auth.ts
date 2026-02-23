import { AUTH_BASE_URL } from './mode';
import { fetchJson } from './http';

export async function getAuthHealth() {
  const url = `${AUTH_BASE_URL}/health`;
  return fetchJson(url);
}

export async function startMockOAuth() {
  const url = `${AUTH_BASE_URL}/oauth/start?redirectTo=${encodeURIComponent('showcase://oauth-callback')}`;
  return fetchJson(url);
}
