const API_BASE_URL = String(import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

function readCsrfToken() {
  return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')?.trim() ?? '';
}

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('The backend API is not configured.');
  }

  if (!/^https?:\/\//i.test(API_BASE_URL)) {
    throw new Error('Invalid API configuration.');
  }

  const method = String(options.method ?? 'GET').toUpperCase();
  const csrfToken = readCsrfToken();
  const headers = new Headers(options.headers);

  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (csrfToken && !['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    headers.set('X-CSRF-Token', csrfToken);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    method,
    headers,
    credentials: 'include',
  });

  if (response.status === 401) {
    window.dispatchEvent(new CustomEvent('forkful:unauthorized'));
  }

  if (!response.ok) {
    throw new Error('The request could not be completed. Please try again.');
  }

  if (response.status === 204) return null;
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new Error('The server returned an unexpected response.');
  }

  return response.json();
}
