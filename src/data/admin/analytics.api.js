/**
 * Admin Analytics API
 * Backend prefix: /admin/analytics
 */
import http from './http.js';

const BASE = '/admin/analytics';

/**
 * Platform analytics KPIs.
 * @param {{ from?: string, to?: string }} [params]
 */
export function getAdminAnalyticsKpis(params) {
  return http.get(`${BASE}/kpis`, { params });
}

/**
 * Transaction list with optional filters.
 * @param {{ page?: number, limit?: number, from?: string, to?: string, type?: string }} [params]
 */
export function getAdminTransactions(params) {
  return http.get(`${BASE}/transactions`, { params });
}

/**
 * Export transactions as CSV.
 * Returns raw text/blob — callers should handle the response directly.
 * @param {{ from?: string, to?: string }} [params]
 */
export function exportAdminTransactionsCsv(params) {
  return http.get(`${BASE}/transactions.csv`, {
    params,
    responseType: 'blob',
  });
}
