// Re-export everything from the canonical auth service.
// This file exists only so legacy imports from modules/auth/api/ keep working.
export {
  signIn,
  signOut,
  refreshAccessToken,
  getAuth,
  getAccessToken,
  getRefreshToken,
  isAuthenticated,
  getCurrentUser,
  default,
} from '../../../auth/api/auth.service.js';
