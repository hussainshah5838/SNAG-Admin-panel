/**
 * Admin Imports API
 * Backend prefix: /admin/imports
 */
import http from './http.js';

const BASE = '/admin/imports';

/**
 * List import jobs with optional filters.
 * @param {{ page?: number, limit?: number, status?: string }} [params]
 */
export function listAdminImportJobs(params) {
  return http.get(BASE, { params });
}

/** Get the status of a specific import job. */
export function getAdminImportStatus(importId) {
  return http.get(`${BASE}/${importId}`);
}

/**
 * Trigger a bulk offers import.
 * Typically multipart/form-data with a CSV file.
 * @param {FormData} formData
 */
export function importAdminOffers(formData) {
  return http.post(`${BASE}/offers`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}
