import http from '../../../data/admin/http.js';

export async function getKpis() {
  return http.get('/admin/dashboard/kpis');
}

export async function getSentimentDistribution() {
  return http.get('/admin/dashboard/sentiment');
}

export async function getOffersRedeemed(period = 'month', option = null) {
  const params = { period };
  if (option) params.opt = option;
  return http.get('/admin/dashboard/offers-redeemed', { params });
}

export async function getMonthlyRevenue(period = 'month', option = null) {
  const params = { period };
  if (option) params.opt = option;
  return http.get('/admin/dashboard/monthly-revenue', { params });
}

export async function getRevenueSplit(period = 'month', option = null) {
  const params = { period };
  if (option) params.opt = option;
  return http.get('/admin/dashboard/revenue-split', { params });
}
