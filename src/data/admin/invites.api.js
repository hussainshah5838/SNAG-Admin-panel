/**
 * Admin Invites API
 * Backend prefix: /admin/invites
 */
import http from './http.js';

const BASE = '/admin/invites';

/**
 * List invites with optional filters.
 * @param {{ q?: string, page?: number, limit?: number, status?: string }} [params]
 */
export function listAdminInvites(params) {
  return http.get(BASE, { params });
}

/** Get a single invite by ID. */
export function getAdminInvite(id) {
  return http.get(`${BASE}/${id}`);
}

/**
 * Create a new invite.
 * @param {{ email: string, role?: string, [key: string]: any }} body
 */
export function createAdminInvite(body) {
  return http.post(BASE, body);
}

/**
 * Update an invite.
 * @param {string} id
 * @param {Record<string, any>} body
 */
export function updateAdminInvite(id, body) {
  return http.put(`${BASE}/${id}`, body);
}

/** Delete an invite by ID. */
export function deleteAdminInvite(id) {
  return http.delete(`${BASE}/${id}`);
}

/** Cancel a pending invite. */
export function cancelAdminInvite(id) {
  return http.patch(`${BASE}/${id}/cancel`);
}
