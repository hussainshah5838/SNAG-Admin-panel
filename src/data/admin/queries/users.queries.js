import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  listAdminUsers,
  getAdminUser,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
  suspendAdminUser,
  activateAdminUser,
} from '../users.api.js';

export function useAdminUsers(params) {
  return useQuery({
    queryKey: adminKeys.users.list(params),
    queryFn: () => listAdminUsers(params),
  });
}

export function useAdminUser(id) {
  return useQuery({
    queryKey: adminKeys.users.detail(id),
    queryFn: () => getAdminUser(id),
    enabled: !!id,
  });
}

export function useCreateAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createAdminUser,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.users.all }),
  });
}

export function useUpdateAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }) => updateAdminUser(id, body),
    onSuccess: (_data, { id }) => {
      qc.invalidateQueries({ queryKey: adminKeys.users.all });
      qc.invalidateQueries({ queryKey: adminKeys.users.detail(id) });
    },
  });
}

export function useDeleteAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteAdminUser,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.users.all }),
  });
}

export function useSuspendAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: suspendAdminUser,
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: adminKeys.users.all });
      qc.invalidateQueries({ queryKey: adminKeys.users.detail(id) });
    },
  });
}

export function useActivateAdminUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: activateAdminUser,
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: adminKeys.users.all });
      qc.invalidateQueries({ queryKey: adminKeys.users.detail(id) });
    },
  });
}
