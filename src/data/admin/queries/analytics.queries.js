import { useQuery } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  getAdminAnalyticsKpis,
  getAdminTransactions,
} from '../analytics.api.js';

export function useAdminAnalyticsKpis(params) {
  return useQuery({
    queryKey: adminKeys.analytics.kpis(params),
    queryFn: () => getAdminAnalyticsKpis(params),
    staleTime: 60_000,
  });
}

export function useAdminTransactions(params) {
  return useQuery({
    queryKey: adminKeys.analytics.transactions(params),
    queryFn: () => getAdminTransactions(params),
  });
}
