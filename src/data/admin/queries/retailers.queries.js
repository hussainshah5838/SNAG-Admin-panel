import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  listAdminRetailers,
  getAdminRetailer,
  createAdminRetailer,
  updateAdminRetailer,
  deleteAdminRetailer,
  approveAdminRetailer,
  rejectAdminRetailer,
} from '../retailers.api.js';

export function useAdminRetailers(params) {
  return useQuery({
    queryKey: adminKeys.retailers.list(params),
    queryFn: () => listAdminRetailers(params),
  });
}

export function useAdminRetailer(id) {
  return useQuery({
    queryKey: adminKeys.retailers.detail(id),
    queryFn: () => getAdminRetailer(id),
    enabled: !!id,
  });
}

export function useCreateAdminRetailer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createAdminRetailer,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.retailers.all }),
  });
}

export function useUpdateAdminRetailer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }) => updateAdminRetailer(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: adminKeys.retailers.all });
      qc.invalidateQueries({ queryKey: adminKeys.retailers.detail(id) });
    },
  });
}

export function useDeleteAdminRetailer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteAdminRetailer,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.retailers.all }),
  });
}

export function useApproveAdminRetailer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: approveAdminRetailer,
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: adminKeys.retailers.all });
      qc.invalidateQueries({ queryKey: adminKeys.retailers.detail(id) });
    },
  });
}

export function useRejectAdminRetailer() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: rejectAdminRetailer,
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: adminKeys.retailers.all });
      qc.invalidateQueries({ queryKey: adminKeys.retailers.detail(id) });
    },
  });
}
