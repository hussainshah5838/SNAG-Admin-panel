/**
 * Admin Retailers API
 * Backend prefix: /admin/retailers
 */
import http from './http.js';

const BASE = '/admin/retailers';

/**
 * List retailers with optional filters.
 * @param {{ q?: string, page?: number, limit?: number, status?: string }} [params]
 */
export function listAdminRetailers(params) {
  return http.get(BASE, { params });
}

/** Get a single retailer by ID. */
export function getAdminRetailer(id) {
  return http.get(`${BASE}/${id}`);
}

/**
 * Create a new retailer.
 * @param {Record<string, any>} body
 */
export function createAdminRetailer(body) {
  return http.post(BASE, body);
}

/**
 * Update a retailer.
 * @param {string} id
 * @param {Record<string, any>} body
 */
export function updateAdminRetailer(id, body) {
  return http.put(`${BASE}/${id}`, body);
}

/** Delete a retailer by ID. */
export function deleteAdminRetailer(id) {
  return http.delete(`${BASE}/${id}`);
}

/** Approve a pending retailer. */
export function approveAdminRetailer(id) {
  return http.patch(`${BASE}/${id}/approve`);
}

/** Reject a pending retailer. */
export function rejectAdminRetailer(id) {
  return http.patch(`${BASE}/${id}/reject`);
}
