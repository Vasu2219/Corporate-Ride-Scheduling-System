# Corporate Ride Scheduling System

A modern React application for corporate ride scheduling built with Vite, Tailwind CSS, and React Router.

## 🚀 Features

### User Features
- 🔐 **Login System** - Secure authentication with JWT tokens
- 📊 **User Dashboard** - View personal ride bookings with status tracking
- 🚗 **Book Rides** - Schedule rides with pickup/drop locations and date/time
- 📱 **Responsive Design** - Mobile-friendly interface
- 🔔 **Toast Notifications** - Real-time feedback for all actions

### Admin Features
- 🛡️ **Admin Panel** - Comprehensive ride management interface
- ✅ **Ride Approval** - Approve or reject ride requests
- 📈 **Analytics Dashboard** - Visual charts showing ride statistics
- 🔍 **Advanced Filtering** - Filter rides by status, user, and date
- 📊 **Real-time Charts** - Bar charts and pie charts for data visualization

### Technical Features
- ⚡ **Vite** - Fast build tool and dev server
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🛣️ **React Router** - Client-side routing with protected routes
- 📡 **Axios** - HTTP client with interceptors for token management
- 🎯 **TypeScript Ready** - Easy migration to TypeScript
- 🧪 **Testing Ready** - Vitest setup for unit testing

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── ui/                 # Base UI components
│   │   ├── Button.jsx      # Reusable button component
│   │   ├── Input.jsx       # Form input component
│   │   ├── Card.jsx        # Card container component
│   │   ├── Badge.jsx       # Status badge component
│   │   ├── LoadingSpinner.jsx # Loading indicator
│   │   └── index.js        # UI components barrel export
│   ├── Header.jsx          # Navigation header
│   ├── RideTable.jsx       # Ride display table
│   └── RideForm.jsx        # Ride booking form
├── pages/                  # Page-level components
│   ├── Login.jsx           # Login page
│   ├── Dashboard.jsx       # User dashboard
│   ├── BookRide.jsx        # Ride booking page
│   └── AdminPanel.jsx      # Admin management panel
├── services/               # API and external services
│   └── api.js             # Axios configuration and API methods
├── utils/                  # Utility functions
│   ├── auth.js            # Authentication utilities
│   ├── date.js            # Date/time formatting utilities
│   ├── validation.js      # Form validation utilities
│   ├── helpers.js         # General helper functions
│   └── index.js           # Utilities barrel export
├── hooks/                  # Custom React hooks
│   ├── useAuth.js         # Authentication hook
│   ├── useApi.js          # API data fetching hook
│   ├── useForm.js         # Form management hook
│   └── index.js           # Hooks barrel export
├── styles/                 # Global CSS and themes
│   ├── index.css          # Main stylesheet with imports
│   └── theme.css          # CSS custom properties and theme
├── App.jsx                # Main app with routing
└── main.jsx              # React app entry point
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Picker**: React DatePicker
- **Notifications**: React Toastify
- **UI Components**: Headless UI

## 🚦 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   # Update .env file if needed
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🔌 API Integration

The frontend expects these API endpoints:

### Authentication
- `POST /api/user/login` - User login

### User Rides
- `GET /api/ride/user/:id` - Get user's rides
- `POST /api/ride/book` - Book a new ride
- `DELETE /api/ride/:id` - Cancel a ride

### Admin Operations
- `GET /api/admin/rides` - Get all rides
- `PUT /api/admin/ride/:id/approve` - Approve a ride
- `PUT /api/admin/ride/:id/reject` - Reject a ride
- `GET /api/admin/analytics` - Get analytics data

## 🔑 Demo Accounts

Use these demo credentials for testing:

**Regular User:**
- Email: `user@company.com`
- Password: `password123`

**Admin User:**
- Email: `admin@company.com`
- Password: `admin123`

## 🎨 Design System

### Component Architecture
- **UI Components** (`src/components/ui/`): Base reusable components
- **Feature Components** (`src/components/`): Business logic components
- **Page Components** (`src/pages/`): Top-level page components

### Styling Approach
- **Tailwind CSS**: Utility-first styling
- **CSS Custom Properties**: Theme variables in `theme.css`
- **Component-scoped styles**: When needed for complex components

### State Management
- **Local State**: React useState for component state
- **Custom Hooks**: Shared state logic (useAuth, useApi, useForm)
- **Context API**: Global state when needed

## 🔧 Utility Functions

### Authentication (`src/utils/auth.js`)
- Token management
- User session handling
- Permission checking

### Date Utilities (`src/utils/date.js`)
- Date formatting
- Time validation
- Relative time calculations

### Form Validation (`src/utils/validation.js`)
- Input validation rules
- Form-specific validators
- Error message handling

### General Helpers (`src/utils/helpers.js`)
- String formatting
- Constants and enums
- Utility functions

## 🎣 Custom Hooks

### useAuth
```jsx
const { user, isAuthenticated, login, logout } = useAuth();
```

### useApi
```jsx
const { data, loading, error, refetch } = useApi(apiFunction, dependencies);
```

### useForm
```jsx
const { values, errors, handleSubmit, getFieldProps } = useForm(initialValues, validation);
```

## 🎯 Best Practices

### Component Structure
- Keep components small and focused
- Use composition over inheritance
- Implement proper prop validation

### State Management
- Lift state up when needed
- Use custom hooks for shared logic
- Keep component state minimal

### Performance
- Use React.memo for expensive components
- Implement proper key props for lists
- Optimize re-renders with useCallback/useMemo

### Code Organization
- Barrel exports for clean imports
- Consistent file naming conventions
- Logical folder structure

## 🔒 Security Features

- JWT token handling
- Protected routes
- Role-based access control
- Secure API communication
- Input validation and sanitization

## 📱 Responsive Design

- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interfaces
- Adaptive navigation

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

3. **Configure environment variables** for production

## 🧪 Testing

- Unit tests with Vitest
- Component testing with React Testing Library
- E2E testing setup ready

## 📚 Documentation

- Comprehensive README
- Inline code documentation
- Component prop documentation
- API integration guide

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with proper testing
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
