import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminKeys } from '../keys.js';
import {
  getAdminSettings,
  updateAdminSettings,
  getAdminControls,
  updateAdminControls,
} from '../settings.api.js';

export function useAdminSettings() {
  return useQuery({
    queryKey: adminKeys.settings.global(),
    queryFn: getAdminSettings,
  });
}

export function useUpdateAdminSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateAdminSettings,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.settings.global() }),
  });
}

export function useAdminControls() {
  return useQuery({
    queryKey: adminKeys.settings.adminControls(),
    queryFn: getAdminControls,
  });
}

export function useUpdateAdminControls() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateAdminControls,
    onSuccess: () => qc.invalidateQueries({ queryKey: adminKeys.settings.adminControls() }),
  });
}
