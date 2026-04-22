/**
 * Stable query-key factories for all admin domains.
 *
 * Usage with TanStack Query:
 *   queryKey: adminKeys.users.list({ q: 'john', page: 1 })
 *   queryClient.invalidateQueries({ queryKey: adminKeys.users.all })
 */

export const adminKeys = {
  // ── Dashboard ──────────────────────────────────────────────────────────────
  dashboard: {
    all: ['admin', 'dashboard'],
    kpis: () => ['admin', 'dashboard', 'kpis'],
    sentiment: () => ['admin', 'dashboard', 'sentiment'],
    offersRedeemed: (params) => ['admin', 'dashboard', 'offers-redeemed', params],
    monthlyRevenue: (params) => ['admin', 'dashboard', 'monthly-revenue', params],
    revenueSplit: (params) => ['admin', 'dashboard', 'revenue-split', params],
  },

  // ── Users ──────────────────────────────────────────────────────────────────
  users: {
    all: ['admin', 'users'],
    list: (params) => ['admin', 'users', 'list', params],
    detail: (id) => ['admin', 'users', id],
  },

  // ── Retailers ──────────────────────────────────────────────────────────────
  retailers: {
    all: ['admin', 'retailers'],
    list: (params) => ['admin', 'retailers', 'list', params],
    detail: (id) => ['admin', 'retailers', id],
  },

  // ── Deals ──────────────────────────────────────────────────────────────────
  deals: {
    all: ['admin', 'deals'],
    list: (params) => ['admin', 'deals', 'list', params],
    detail: (id) => ['admin', 'deals', id],
  },

  // ── Analytics ──────────────────────────────────────────────────────────────
  analytics: {
    all: ['admin', 'analytics'],
    kpis: (params) => ['admin', 'analytics', 'kpis', params],
    transactions: (params) => ['admin', 'analytics', 'transactions', params],
  },

  // ── Reports ────────────────────────────────────────────────────────────────
  reports: {
    all: ['admin', 'reports'],
    users: (params) => ['admin', 'reports', 'users', params],
    merchants: (params) => ['admin', 'reports', 'merchants', params],
    financials: (params) => ['admin', 'reports', 'financials', params],
    fraud: (params) => ['admin', 'reports', 'fraud', params],
    offers: (params) => ['admin', 'reports', 'offers', params],
  },

  // ── Settings ───────────────────────────────────────────────────────────────
  settings: {
    all: ['admin', 'settings'],
    global: () => ['admin', 'settings', 'global'],
    adminControls: () => ['admin', 'settings', 'admin-controls'],
  },

  // ── Invites ────────────────────────────────────────────────────────────────
  invites: {
    all: ['admin', 'invites'],
    list: (params) => ['admin', 'invites', 'list', params],
    detail: (id) => ['admin', 'invites', id],
  },

  // ── Audit ──────────────────────────────────────────────────────────────────
  audit: {
    all: ['admin', 'audit'],
    list: (params) => ['admin', 'audit', 'list', params],
    stats: () => ['admin', 'audit', 'stats'],
  },

  // ── Redemptions ────────────────────────────────────────────────────────────
  redemptions: {
    all: ['admin', 'redemptions'],
    list: (params) => ['admin', 'redemptions', 'list', params],
    stats: () => ['admin', 'redemptions', 'stats'],
    detail: (id) => ['admin', 'redemptions', id],
  },

  // ── Imports ────────────────────────────────────────────────────────────────
  imports: {
    all: ['admin', 'imports'],
    list: (params) => ['admin', 'imports', 'list', params],
    status: (importId) => ['admin', 'imports', importId],
  },
};
