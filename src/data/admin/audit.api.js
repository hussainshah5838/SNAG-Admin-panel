/**
 * Admin Audit API
 * Backend prefix: /admin/audit
 */
import http from './http.js';

const BASE = '/admin/audit';

/**
 * List audit log entries with optional filters.
 * @param {{ page?: number, limit?: number, action?: string, resource?: string, from?: string, to?: string }} [params]
 */
export function listAdminAuditLogs(params) {
  return http.get(BASE, { params });
}

/** Get aggregate audit statistics. */
export function getAdminAuditStats() {
  return http.get(`${BASE}/stats`);
}
