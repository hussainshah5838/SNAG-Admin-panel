/**
 * Admin Users API
 * Backend prefix: /admin/users
 */
import http from './http.js';

const BASE = '/admin/users';

/**
 * List users with optional filters.
 * @param {{ q?: string, page?: number, limit?: number, status?: string, role?: string }} [params]
 */
export function listAdminUsers(params) {
  return http.get(BASE, { params });
}

/** Get a single user by ID. */
export function getAdminUser(id) {
  return http.get(`${BASE}/${id}`);
}

/**
 * Create a new user.
 * @param {{ email: string, role: string, [key: string]: any }} body
 */
export function createAdminUser(body) {
  return http.post(BASE, body);
}

/**
 * Update a user.
 * @param {string} id
 * @param {Record<string, any>} body
 */
export function updateAdminUser(id, body) {
  return http.put(`${BASE}/${id}`, body);
}

/** Delete a user by ID. */
export function deleteAdminUser(id) {
  return http.delete(`${BASE}/${id}`);
}

/** Suspend a user account. */
export function suspendAdminUser(id) {
  return http.patch(`${BASE}/${id}/suspend`);
}

/** Reactivate a suspended user account. */
export function activateAdminUser(id) {
  return http.patch(`${BASE}/${id}/activate`);
}
