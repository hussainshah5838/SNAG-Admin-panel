/**
 * Thin re-export so http.js and other modules can import getAccessToken
 * without depending on the full auth service.
 */
export { getAccessToken, getRefreshToken, getAuth } from './api/auth.service.js';
