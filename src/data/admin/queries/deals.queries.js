import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  listAdminDeals,
  getAdminDeal,
  createAdminDeal,
  updateAdminDeal,
  deleteAdminDeal,
  approveAdminDeal,
  rejectAdminDeal,
  flagAdminDeal,
  archiveAdminDeal,
} from '../deals.api.js';

export function useAdminDeals(params) {
  return useQuery({
    queryKey: adminKeys.deals.list(params),
    queryFn: () => listAdminDeals(params),
  });
}

export function useAdminDeal(id) {
  return useQuery({
    queryKey: adminKeys.deals.detail(id),
    queryFn: () => getAdminDeal(id),
    enabled: !!id,
  });
}

export function useCreateAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createAdminDeal,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.deals.all }),
  });
}

export function useUpdateAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }) => updateAdminDeal(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: adminKeys.deals.all });
      qc.invalidateQueries({ queryKey: adminKeys.deals.detail(id) });
    },
  });
}

export function useDeleteAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteAdminDeal,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.deals.all }),
  });
}

function invalidateDeal(qc, id) {
  qc.invalidateQueries({ queryKey: adminKeys.deals.all });
  qc.invalidateQueries({ queryKey: adminKeys.deals.detail(id) });
}

export function useApproveAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: approveAdminDeal,
    onSuccess: (_data, id) => invalidateDeal(qc, id),
  });
}

export function useRejectAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: rejectAdminDeal,
    onSuccess: (_data, id) => invalidateDeal(qc, id),
  });
}

export function useFlagAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: flagAdminDeal,
    onSuccess: (_data, id) => invalidateDeal(qc, id),
  });
}

export function useArchiveAdminDeal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: archiveAdminDeal,
    onSuccess: (_data, id) => invalidateDeal(qc, id),
  });
}
