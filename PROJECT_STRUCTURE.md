# 🚗 Corporate Ride Booking - React Folder Structure

## 📁 Project Structure

```
src/
├── assets/                     # Static files (images, icons, logos)
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-bg.jpg
│   │   └── default-avatar.png
│   ├── icons/
│   │   ├── car.svg
│   │   ├── location.svg
│   │   └── calendar.svg
│   └── index.js               # Assets barrel export
├── components/                 # Reusable UI components
│   ├── common/                # Generic reusable components
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   ├── Button.module.css
│   │   │   └── index.js
│   │   ├── Input/
│   │   │   ├── Input.jsx
│   │   │   └── index.js
│   │   ├── Modal/
│   │   │   ├── Modal.jsx
│   │   │   └── index.js
│   │   ├── LoadingSpinner/
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── index.js
│   │   └── index.js
│   ├── layout/                # Layout components
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── index.js
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.jsx
│   │   │   └── index.js
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── index.js
│   │   └── index.js
│   ├── features/              # Feature-specific components
│   │   ├── ride/
│   │   │   ├── RideCard/
│   │   │   │   ├── RideCard.jsx
│   │   │   │   └── index.js
│   │   │   ├── RideForm/
│   │   │   │   ├── RideForm.jsx
│   │   │   │   └── index.js
│   │   │   ├── RideList/
│   │   │   │   ├── RideList.jsx
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   ├── auth/
│   │   │   ├── LoginForm/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── index.js
│   │   │   ├── RoleSwitcher/
│   │   │   │   ├── RoleSwitcher.jsx
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   ├── admin/
│   │   │   ├── RideManagement/
│   │   │   │   ├── RideManagement.jsx
│   │   │   │   └── index.js
│   │   │   ├── WeeklyReport/
│   │   │   │   ├── WeeklyReport.jsx
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   └── index.js
│   └── index.js               # Main components barrel export
├── pages/                     # Page-level components
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── index.js
│   ├── user/
│   │   ├── DashboardPage.jsx
│   │   ├── BookRidePage.jsx
│   │   ├── RideHistoryPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── index.js
│   ├── admin/
│   │   ├── AdminDashboardPage.jsx
│   │   ├── RideManagementPage.jsx
│   │   ├── ReportsPage.jsx
│   │   ├── UsersPage.jsx
│   │   └── index.js
│   ├── common/
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── UnauthorizedPage.jsx
│   │   └── index.js
│   └── index.js
├── context/                   # React Context for global state
│   ├── AuthContext.jsx       # Authentication state
│   ├── RideContext.jsx       # Ride booking state
│   ├── NotificationContext.jsx # Notifications state
│   ├── ThemeContext.jsx      # Theme/UI state
│   └── index.js
├── hooks/                     # Custom React hooks
│   ├── useAuth.js            # Authentication hook
│   ├── useApi.js             # API calls hook
│   ├── useLocalStorage.js    # Local storage hook
│   ├── useDebounce.js        # Debounce hook
│   ├── useToast.js           # Toast notifications hook
│   └── index.js
├── services/                  # API services and mock data
│   ├── api/
│   │   ├── authService.js    # Authentication API
│   │   ├── rideService.js    # Ride booking API
│   │   ├── adminService.js   # Admin operations API
│   │   ├── userService.js    # User management API
│   │   └── index.js
│   ├── mock/
│   │   ├── mockAuthData.js   # Mock authentication data
│   │   ├── mockRideData.js   # Mock ride data
│   │   ├── mockUserData.js   # Mock user data
│   │   └── index.js
│   ├── httpClient.js         # Axios configuration
│   └── index.js
├── routes/                    # Route definitions and guards
│   ├── AppRoutes.jsx         # Main route configuration
│   ├── ProtectedRoute.jsx    # Authentication guard
│   ├── AdminRoute.jsx        # Admin role guard
│   ├── PublicRoute.jsx       # Public routes guard
│   └── index.js
├── utils/                     # Utility functions
│   ├── auth.js               # Authentication utilities
│   ├── constants.js          # App constants
│   ├── dateHelpers.js        # Date formatting utilities
│   ├── formatters.js         # Data formatting utilities
│   ├── validators.js         # Form validation utilities
│   ├── storage.js            # Local/Session storage utilities
│   ├── errorHandlers.js      # Error handling utilities
│   └── index.js
├── styles/                    # Global styles and themes
│   ├── globals.css           # Global CSS styles
│   ├── variables.css         # CSS custom properties
│   ├── themes/
│   │   ├── light.css         # Light theme
│   │   ├── dark.css          # Dark theme
│   │   └── index.js
│   ├── components/           # Component-specific styles
│   │   ├── Button.module.css
│   │   ├── Modal.module.css
│   │   └── index.js
│   └── index.js
├── config/                    # Configuration files
│   ├── environment.js        # Environment variables
│   ├── apiEndpoints.js       # API endpoint definitions
│   ├── appConfig.js          # App configuration
│   └── index.js
├── __tests__/                 # Test files
│   ├── components/
│   ├── pages/
│   ├── utils/
│   └── setupTests.js
├── App.jsx                   # Main App component
├── index.js                  # React DOM render
└── reportWebVitals.js        # Performance monitoring
```

## 📝 Folder Descriptions

| Folder | Purpose |
|--------|---------|
| `assets/` | Static files like images, icons, logos organized by type |
| `components/common/` | Generic reusable UI components (Button, Input, Modal) |
| `components/layout/` | Layout-specific components (Header, Sidebar, Footer) |
| `components/features/` | Feature-specific components organized by domain |
| `pages/` | Page-level components organized by user role and functionality |
| `context/` | React Context providers for global state management |
| `hooks/` | Custom React hooks for reusable logic |
| `services/api/` | Real API service functions using Axios |
| `services/mock/` | Mock data and services for development/testing |
| `routes/` | Route definitions and authentication guards |
| `utils/` | Pure utility functions and helpers |
| `styles/` | Global CSS, themes, and component-specific styles |
| `config/` | Application configuration and environment setup |
| `__tests__/` | Test files organized by feature/component |

## 🎯 Key Benefits of This Structure

1. **Scalability**: Easy to add new features without restructuring
2. **Maintainability**: Clear separation of concerns and responsibility
3. **Reusability**: Components are organized for maximum reuse
4. **Team Collaboration**: Clear conventions for where to place new code
5. **Testing**: Test files mirror the source structure
6. **Performance**: Barrel exports enable efficient code splitting
