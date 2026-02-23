import { API_BASE_URL } from './mode';
import { fetchJson } from './http';

export async function getApiHealth() {
  const url = `${API_BASE_URL}/health`;
  return fetchJson(url);
}

export async function getItems() {
  const url = `${API_BASE_URL}/v1/items`;
  return fetchJson(url);
}
