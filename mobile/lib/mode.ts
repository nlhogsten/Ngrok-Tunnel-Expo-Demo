import Constants from 'expo-constants';

const AUTO_VALUE = 'auto';

function inferExpoHost(): string | null {
  const hostUri = Constants.expoConfig?.hostUri || null;
  if (!hostUri) return null;
  return hostUri.split(':')[0] || null;
}

function normalizeEnvUrl(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.toLowerCase() === AUTO_VALUE) return null;
  return trimmed;
}

const inferredHost = inferExpoHost();
const fallbackApi = inferredHost ? `http://${inferredHost}:5101` : 'http://localhost:5101';
const fallbackAuth = inferredHost ? `http://${inferredHost}:5102` : 'http://localhost:5102';

export const API_BASE_URL = normalizeEnvUrl(process.env.EXPO_PUBLIC_API_BASE_URL) || fallbackApi;
export const AUTH_BASE_URL = normalizeEnvUrl(process.env.EXPO_PUBLIC_AUTH_BASE_URL) || fallbackAuth;

export function detectMode(): 'local' | 'local-nginx' | 'tunnel' | 'unknown' {
  const combined = `${API_BASE_URL} ${AUTH_BASE_URL}`;
  if (combined.includes('showcase.local')) return 'local-nginx';
  if (combined.includes('localhost') || combined.includes('127.0.0.1') || combined.includes('192.168.') || combined.includes('10.')) return 'local';
  if (combined.includes('ngrok')) return 'tunnel';
  return 'unknown';
}
