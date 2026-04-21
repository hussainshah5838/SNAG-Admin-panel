/**
 * Admin Redemptions API
 * Backend prefix: /admin/redemptions
 */
import http from './http.js';

const BASE = '/admin/redemptions';

/**
 * List redemptions with optional filters.
 * @param {{ page?: number, limit?: number, from?: string, to?: string, userId?: string, dealId?: string }} [params]
 */
export function listAdminRedemptions(params) {
  return http.get(BASE, { params });
}

/** Get aggregate redemption statistics. */
export function getAdminRedemptionStats() {
  return http.get(`${BASE}/stats`);
}

/** Get a single redemption by ID. */
export function getAdminRedemption(id) {
  return http.get(`${BASE}/${id}`);
}
