import { useQuery } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import { listAdminAuditLogs, getAdminAuditStats } from '../audit.api.js';

export function useAdminAuditLogs(params) {
  return useQuery({
    queryKey: adminKeys.audit.list(params),
    queryFn: () => listAdminAuditLogs(params),
  });
}

export function useAdminAuditStats() {
  return useQuery({
    queryKey: adminKeys.audit.stats(),
    queryFn: getAdminAuditStats,
    staleTime: 30_000,
  });
}
