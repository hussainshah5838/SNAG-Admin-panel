/**
 * Admin Reports API
 * Backend prefix: /admin/reports
 */
import http from './http.js';

const BASE = '/admin/reports';

/**
 * User activity report.
 * @param {{ from?: string, to?: string, [key: string]: any }} [params]
 */
export function getAdminUserReports(params) {
  return http.get(`${BASE}/users`, { params });
}

/**
 * Merchant performance report.
 * @param {{ from?: string, to?: string, [key: string]: any }} [params]
 */
export function getAdminMerchantReports(params) {
  return http.get(`${BASE}/merchants`, { params });
}

/**
 * Financial summary report.
 * @param {{ from?: string, to?: string, [key: string]: any }} [params]
 */
export function getAdminFinancialReports(params) {
  return http.get(`${BASE}/financials`, { params });
}

/**
 * Fraud detection report.
 * @param {{ from?: string, to?: string, [key: string]: any }} [params]
 */
export function getAdminFraudReports(params) {
  return http.get(`${BASE}/fraud`, { params });
}

/**
 * Offer performance report.
 * @param {{ from?: string, to?: string, [key: string]: any }} [params]
 */
export function getAdminOfferReports(params) {
  return http.get(`${BASE}/offers`, { params });
}
