// =============================================================================
// PAGES BARREL EXPORT
// =============================================================================

// Auth Pages
export { default as Login } from './Login';
export { default as SignUp } from './SignUp';

// User Pages
export { default as Dashboard } from './Dashboard';
export { default as BookRide } from './BookRide';

// Admin Pages
export { default as AdminPanel } from './AdminPanel';

// Common Pages
export { default as HomePage } from './common/HomePage';
export { default as NotFoundPage } from './common/NotFoundPage';
export { default as UnauthorizedPage } from './common/UnauthorizedPage';

// Re-export from subdirectories
export * from './auth';
export * from './user';
export * from './admin';
export * from './common';
