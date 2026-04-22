import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  listAdminInvites,
  getAdminInvite,
  createAdminInvite,
  updateAdminInvite,
  deleteAdminInvite,
  cancelAdminInvite,
} from '../invites.api.js';

export function useAdminInvites(params) {
  return useQuery({
    queryKey: adminKeys.invites.list(params),
    queryFn: () => listAdminInvites(params),
  });
}

export function useAdminInvite(id) {
  return useQuery({
    queryKey: adminKeys.invites.detail(id),
    queryFn: () => getAdminInvite(id),
    enabled: !!id,
  });
}

export function useCreateAdminInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createAdminInvite,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.invites.all }),
  });
}

export function useUpdateAdminInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }) => updateAdminInvite(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: adminKeys.invites.all });
      qc.invalidateQueries({ queryKey: adminKeys.invites.detail(id) });
    },
  });
}

export function useDeleteAdminInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteAdminInvite,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.invites.all }),
  });
}

export function useCancelAdminInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cancelAdminInvite,
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: adminKeys.invites.all });
      qc.invalidateQueries({ queryKey: adminKeys.invites.detail(id) });
    },
  });
}
