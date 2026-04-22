// Data layer — src/data/admin
// All admin API functions and query-key factories are re-exported here.
// Import from this barrel in page components when you're ready to wire up real data:
//
//   import { getAdminDashboardKpis, adminKeys } from '@/data/admin';
//   import { useAdminDashboardKpis } from '@/data/admin/queries/dashboard.queries';

export { AppRequestError, default as adminHttp } from './http.js';
export { adminKeys } from './keys.js';

// Dashboard
export {
  getAdminDashboardKpis,
  getAdminSentiment,
  getAdminOffersRedeemed,
  getAdminMonthlyRevenue,
  getAdminRevenueSplit,
} from './dashboard.api.js';

// Users
export {
  listAdminUsers,
  getAdminUser,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser,
  suspendAdminUser,
  activateAdminUser,
} from './users.api.js';

// Retailers
export {
  listAdminRetailers,
  getAdminRetailer,
  createAdminRetailer,
  updateAdminRetailer,
  deleteAdminRetailer,
  approveAdminRetailer,
  rejectAdminRetailer,
} from './retailers.api.js';

// Deals
export {
  listAdminDeals,
  getAdminDeal,
  createAdminDeal,
  updateAdminDeal,
  deleteAdminDeal,
  approveAdminDeal,
  rejectAdminDeal,
  flagAdminDeal,
  archiveAdminDeal,
} from './deals.api.js';

// Analytics
export {
  getAdminAnalyticsKpis,
  getAdminTransactions,
  exportAdminTransactionsCsv,
} from './analytics.api.js';

// Reports
export {
  getAdminUserReports,
  getAdminMerchantReports,
  getAdminFinancialReports,
  getAdminFraudReports,
  getAdminOfferReports,
} from './reports.api.js';

// Settings
export {
  getAdminSettings,
  updateAdminSettings,
  getAdminControls,
  updateAdminControls,
} from './settings.api.js';

// Invites
export {
  listAdminInvites,
  getAdminInvite,
  createAdminInvite,
  updateAdminInvite,
  deleteAdminInvite,
  cancelAdminInvite,
} from './invites.api.js';

// Audit
export {
  listAdminAuditLogs,
  getAdminAuditStats,
} from './audit.api.js';

// Redemptions
export {
  listAdminRedemptions,
  getAdminRedemptionStats,
  getAdminRedemption,
} from './redemptions.api.js';

// Imports
export {
  listAdminImportJobs,
  getAdminImportStatus,
  importAdminOffers,
} from './imports.api.js';
