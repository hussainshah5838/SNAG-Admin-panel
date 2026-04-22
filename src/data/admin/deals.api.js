/**
 * Admin Deals API
 * Backend prefix: /admin/deals
 */
import http from './http.js';

const BASE = '/admin/deals';

/**
 * List deals with optional filters.
 * @param {{ q?: string, page?: number, limit?: number, status?: string, retailerId?: string }} [params]
 */
export function listAdminDeals(params) {
  return http.get(BASE, { params });
}

/** Get a single deal by ID. */
export function getAdminDeal(id) {
  return http.get(`${BASE}/${id}`);
}

/**
 * Create a new deal.
 * @param {Record<string, any>} body
 */
export function createAdminDeal(body) {
  return http.post(BASE, body);
}

/**
 * Update a deal.
 * @param {string} id
 * @param {Record<string, any>} body
 */
export function updateAdminDeal(id, body) {
  return http.put(`${BASE}/${id}`, body);
}

/** Delete a deal by ID. */
export function deleteAdminDeal(id) {
  return http.delete(`${BASE}/${id}`);
}

/** Approve a pending deal. */
export function approveAdminDeal(id) {
  return http.patch(`${BASE}/${id}/approve`);
}

/** Reject a pending deal. */
export function rejectAdminDeal(id) {
  return http.patch(`${BASE}/${id}/reject`);
}

/** Flag a deal for review. */
export function flagAdminDeal(id) {
  return http.patch(`${BASE}/${id}/flag`);
}

/** Archive a deal. */
export function archiveAdminDeal(id) {
  return http.patch(`${BASE}/${id}/archive`);
}
