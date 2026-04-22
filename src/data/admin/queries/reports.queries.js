import { useQuery } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  getAdminUserReports,
  getAdminMerchantReports,
  getAdminFinancialReports,
  getAdminFraudReports,
  getAdminOfferReports,
} from '../reports.api.js';

export function useAdminUserReports(params) {
  return useQuery({
    queryKey: adminKeys.reports.users(params),
    queryFn: () => getAdminUserReports(params),
  });
}

export function useAdminMerchantReports(params) {
  return useQuery({
    queryKey: adminKeys.reports.merchants(params),
    queryFn: () => getAdminMerchantReports(params),
  });
}

export function useAdminFinancialReports(params) {
  return useQuery({
    queryKey: adminKeys.reports.financials(params),
    queryFn: () => getAdminFinancialReports(params),
  });
}

export function useAdminFraudReports(params) {
  return useQuery({
    queryKey: adminKeys.reports.fraud(params),
    queryFn: () => getAdminFraudReports(params),
  });
}

export function useAdminOfferReports(params) {
  return useQuery({
    queryKey: adminKeys.reports.offers(params),
    queryFn: () => getAdminOfferReports(params),
  });
}
