// =============================================================================
// MAIN COMPONENTS BARREL EXPORT
// =============================================================================

// Common UI Components
export { default as Button } from './common/Button';
export { default as Input } from './common/Input';
export { default as Modal } from './common/Modal';
export { default as LoadingSpinner } from './common/LoadingSpinner';

// Layout Components
export { default as Header } from './layout/Header';
export { default as Sidebar } from './layout/Sidebar';
export { default as Footer } from './layout/Footer';

// Feature Components - Auth
export { default as LoginForm } from './features/auth/LoginForm';
export { default as RoleSwitcher } from './features/auth/RoleSwitcher';

// Feature Components - Ride
export { default as RideCard } from './features/ride/RideCard';
export { default as RideForm } from './features/ride/RideForm';
export { default as RideList } from './features/ride/RideList';

// Feature Components - Admin
export { default as RideManagement } from './features/admin/RideManagement';
export { default as WeeklyReport } from './features/admin/WeeklyReport';

// Re-export everything from subdirectories
export * from './common';
export * from './layout';
export * from './features';
