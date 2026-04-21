/**
 * Shared axios instance for all /api/v1/admin/* calls.
 *
 * Env convention:
 *   VITE_API_URL must include the full prefix, e.g. http://localhost:4000/api/v1
 *   The instance uses this as baseURL so every api module can use relative paths
 *   like "/admin/dashboard/kpis" without repeating the prefix.
 */
import axios from 'axios';
import { getAccessToken } from '../../auth/token.js';

const adminHttp = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

// ── Request: attach Bearer token when available ──────────────────────────────
adminHttp.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response: unwrap { success, data } envelope ───────────────────────────────
adminHttp.interceptors.response.use(
  (response) => {
    const body = response.data;

    // Backend always returns { success: true, data: ... } on success
    if (body && typeof body === 'object' && 'success' in body) {
      if (body.success === false) {
        const msg =
          body.error?.message || body.message || 'Request failed';
        return Promise.reject(new AppRequestError(msg, body.error?.code, response.status));
      }
      // Return the inner data so callers never have to unwrap manually
      return body.data ?? body;
    }

    // Non-envelope responses (e.g. CSV blobs) pass through as-is
    return response.data;
  },
  (error) => {
    const status = error?.response?.status;
    const body = error?.response?.data;
    const msg =
      body?.error?.message ||
      body?.message ||
      error.message ||
      'Request failed';
    const code = body?.error?.code;
    return Promise.reject(new AppRequestError(msg, code, status));
  }
);

/**
 * Structured error thrown by the admin HTTP layer.
 * @property {string}          message  - Human-readable message from backend
 * @property {string|undefined} code    - Machine-readable error code (e.g. "NOT_FOUND")
 * @property {number|undefined} status  - HTTP status code
 */
export class AppRequestError extends Error {
  constructor(message, code, status) {
    super(message);
    this.name = 'AppRequestError';
    this.code = code;
    this.status = status;
  }
}

export default adminHttp;
