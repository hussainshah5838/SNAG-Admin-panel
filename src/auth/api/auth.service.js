/**
 * Auth service — handles login, logout, token storage, and silent refresh.
 *
 * Backend token shape on login/refresh:
 *   { accessToken: string, refreshToken: string, user: { id, email, role, ... } }
 *
 * Storage key: "zavolla_auth"
 * Stored shape: { accessToken, refreshToken, user }
 */
import client from '../../shared/http/client.js';

const STORAGE_KEY = 'zavolla_auth';

// ── Storage helpers ───────────────────────────────────────────────────────────

function persist(payload, remember = true) {
  const raw = JSON.stringify(payload);
  try {
    if (remember) {
      localStorage.setItem(STORAGE_KEY, raw);
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      sessionStorage.setItem(STORAGE_KEY, raw);
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* storage blocked */
  }
}

export function getAuth() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getAccessToken() {
  return getAuth()?.accessToken ?? null;
}

export function getRefreshToken() {
  return getAuth()?.refreshToken ?? null;
}

export function isAuthenticated() {
  return !!getAccessToken();
}

export function getCurrentUser() {
  return getAuth()?.user ?? null;
}

function clearAuth() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

// ── API calls ─────────────────────────────────────────────────────────────────

/**
 * Sign in with email + password.
 * Stores tokens on success.
 * @returns {{ ok: true, user: object } | never}
 */
export async function signIn({ email, password, remember = true }) {
  // Backend returns { success: true, data: { accessToken, refreshToken, user } }
  // The shared client does NOT unwrap envelopes, so we unwrap here.
  const response = await client.post('/auth/login', { email, password });
  const data = response.data?.data ?? response.data;

  const { accessToken, refreshToken, user } = data;
  persist({ accessToken, refreshToken, user }, remember);

  return { ok: true, user };
}

/**
 * Exchange a refresh token for a new access token.
 * Updates stored accessToken in place.
 * @returns {string} new accessToken
 */
export async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error('No refresh token available');

  const response = await client.post('/auth/refresh-token', { refreshToken });
  const data = response.data?.data ?? response.data;

  const { accessToken } = data;

  // Patch only the access token — keep everything else intact
  const current = getAuth();
  const inLocal = !!localStorage.getItem(STORAGE_KEY);
  persist({ ...current, accessToken }, inLocal);

  return accessToken;
}

/**
 * Sign out — calls backend to invalidate the refresh token, then clears storage.
 */
export async function signOut() {
  const refreshToken = getRefreshToken();
  const accessToken = getAccessToken();

  // Best-effort server logout — don't block UI on failure
  if (accessToken) {
    try {
      await client.post(
        '/auth/logout',
        { refreshToken },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
    } catch {
      /* ignore — clear locally regardless */
    }
  }

  clearAuth();
}

export default { signIn, signOut, refreshAccessToken, getAuth, getAccessToken, getRefreshToken, isAuthenticated, getCurrentUser };
