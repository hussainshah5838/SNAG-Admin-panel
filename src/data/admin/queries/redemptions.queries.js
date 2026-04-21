import { useQuery } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  listAdminRedemptions,
  getAdminRedemptionStats,
  getAdminRedemption,
} from '../redemptions.api.js';

export function useAdminRedemptions(params) {
  return useQuery({
    queryKey: adminKeys.redemptions.list(params),
    queryFn: () => listAdminRedemptions(params),
  });
}

export function useAdminRedemptionStats() {
  return useQuery({
    queryKey: adminKeys.redemptions.stats(),
    queryFn: getAdminRedemptionStats,
    staleTime: 30_000,
  });
}

export function useAdminRedemption(id) {
  return useQuery({
    queryKey: adminKeys.redemptions.detail(id),
    queryFn: () => getAdminRedemption(id),
    enabled: !!id,
  });
}
