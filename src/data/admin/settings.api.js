/**
 * Admin Settings API
 * Backend prefix: /admin/settings
 */
import http from './http.js';

const BASE = '/admin/settings';

/** Get global platform settings. */
export function getAdminSettings() {
  return http.get(BASE);
}

/**
 * Update global platform settings.
 * @param {Record<string, any>} body
 */
export function updateAdminSettings(body) {
  return http.put(BASE, body);
}

/** Get admin control flags. */
export function getAdminControls() {
  return http.get(`${BASE}/admin-controls`);
}

/**
 * Update admin control flags.
 * @param {Record<string, any>} body
 */
export function updateAdminControls(body) {
  return http.put(`${BASE}/admin-controls`, body);
}
