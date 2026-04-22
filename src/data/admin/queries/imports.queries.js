import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  listAdminImportJobs,
  getAdminImportStatus,
  importAdminOffers,
} from '../imports.api.js';

export function useAdminImportJobs(params) {
  return useQuery({
    queryKey: adminKeys.imports.list(params),
    queryFn: () => listAdminImportJobs(params),
  });
}

export function useAdminImportStatus(importId) {
  return useQuery({
    queryKey: adminKeys.imports.status(importId),
    queryFn: () => getAdminImportStatus(importId),
    enabled: !!importId,
    // Poll every 3 s while a job is in-flight — caller can override refetchInterval
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === 'processing' || status === 'pending' ? 3_000 : false;
    },
  });
}

export function useImportAdminOffers() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: importAdminOffers,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.imports.all }),
  });
}
