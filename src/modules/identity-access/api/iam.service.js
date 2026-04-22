import http from '../../../data/admin/http.js';

// ── Users ─────────────────────────────────────────────────────────────────────

export function listUsers({ q = '', page = 1, limit = 10 } = {}) {
  return http.get('/admin/users', { params: { q, page, limit } });
}

export function getUser(id) {
  return http.get(`/admin/users/${id}`);
}

export function createUser(payload) {
  return http.post('/admin/users', payload);
}

export function updateUser(id, payload) {
  return http.put(`/admin/users/${id}`, payload);
}

export function deleteUser(id) {
  return http.delete(`/admin/users/${id}`);
}

export function suspendUser(id) {
  return http.patch(`/admin/users/${id}/suspend`);
}

export function activateUser(id) {
  return http.patch(`/admin/users/${id}/activate`);
}

// ── Retailers ─────────────────────────────────────────────────────────────────

export function listRetailers({ q = '', page = 1, limit = 10 } = {}) {
  return http.get('/admin/retailers', { params: { q, page, limit } });
}

export function getRetailer(id) {
  return http.get(`/admin/retailers/${id}`);
}

export function createRetailer(payload) {
  return http.post('/admin/retailers', payload);
}

export function updateRetailer(id, payload) {
  return http.put(`/admin/retailers/${id}`, payload);
}

export function deleteRetailer(id) {
  return http.delete(`/admin/retailers/${id}`);
}

export function approveRetailer(id) {
  return http.patch(`/admin/retailers/${id}/approve`);
}

export function rejectRetailer(id) {
  return http.patch(`/admin/retailers/${id}/reject`);
}
