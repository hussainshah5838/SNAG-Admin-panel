/**
 * Admin Dashboard API
 * Backend prefix: /admin/dashboard
 */
import http from './http.js';

const BASE = '/admin/dashboard';

/** Platform KPIs (total users, revenue, active deals, etc.) */
export function getAdminDashboardKpis() {
  return http.get(`${BASE}/kpis`);
}

/** Sentiment distribution across the platform */
export function getAdminSentiment() {
  return http.get(`${BASE}/sentiment`);
}

/**
 * Offers redeemed over time.
 * @param {{ from?: string, to?: string, interval?: string }} [params]
 */
export function getAdminOffersRedeemed(params) {
  return http.get(`${BASE}/offers-redeemed`, { params });
}

/**
 * Monthly revenue data.
 * @param {{ from?: string, to?: string }} [params]
 */
export function getAdminMonthlyRevenue(params) {
  return http.get(`${BASE}/monthly-revenue`, { params });
}

/**
 * Revenue split by category.
 * @param {{ from?: string, to?: string }} [params]
 */
export function getAdminRevenueSplit(params) {
  return http.get(`${BASE}/revenue-split`, { params });
}
