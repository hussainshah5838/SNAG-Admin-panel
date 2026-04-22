import { useQuery } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  getAdminDashboardKpis,
  getAdminSentiment,
  getAdminOffersRedeemed,
  getAdminMonthlyRevenue,
  getAdminRevenueSplit,
} from '../dashboard.api.js';

/** KPIs refresh every 60 s — they're expensive aggregates. */
const KPI_STALE = 60_000;

export function useAdminDashboardKpis() {
  return useQuery({
    queryKey: adminKeys.dashboard.kpis(),
    queryFn: getAdminDashboardKpis,
    staleTime: KPI_STALE,
  });
}

export function useAdminSentiment() {
  return useQuery({
    queryKey: adminKeys.dashboard.sentiment(),
    queryFn: getAdminSentiment,
    staleTime: KPI_STALE,
  });
}

export function useAdminOffersRedeemed(params) {
  return useQuery({
    queryKey: adminKeys.dashboard.offersRedeemed(params),
    queryFn: () => getAdminOffersRedeemed(params),
    staleTime: KPI_STALE,
  });
}

export function useAdminMonthlyRevenue(params) {
  return useQuery({
    queryKey: adminKeys.dashboard.monthlyRevenue(params),
    queryFn: () => getAdminMonthlyRevenue(params),
    staleTime: KPI_STALE,
  });
}

export function useAdminRevenueSplit(params) {
  return useQuery({
    queryKey: adminKeys.dashboard.revenueSplit(params),
    queryFn: () => getAdminRevenueSplit(params),
    staleTime: KPI_STALE,
  });
}
