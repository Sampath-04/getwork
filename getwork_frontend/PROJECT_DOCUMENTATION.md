# GetWork Frontend - Complete Project Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Component Tree](#component-tree)
4. [Folder Structure](#folder-structure)
5. [Page Structure](#page-structure)
6. [API Service Setup](#api-service-setup)
7. [State Management](#state-management)
8. [Routing Plan](#routing-plan)
9. [Reusable UI Components](#reusable-ui-components)
10. [Implementation Details](#implementation-details)

---

## 🎯 Overview

GetWork is a full-featured project management application built with:
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management
- **Axios** - HTTP client with interceptors and cookie support
- **React Hot Toast** - User notifications
- **httpOnly Cookies** - Secure JWT token storage

---

## 🏗️ Architecture

### Frontend Architecture Layers

```
┌─────────────────────────────────────────┐
│           Pages (App Router)            │
│  - Route definitions                    │
│  - Page-level logic                     │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Components Layer               │
│  - Presentational components            │
│  - Business logic components            │
│  - Layout components                    │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         State Management (Zustand)      │
│  - Auth state                           │
│  - Project state                        │
│  - Task state                           │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          API Service Layer              │
│  - HTTP client (Axios)                  │
│  - API endpoints                        │
│  - Request/Response interceptors        │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│           Backend API                   │
│  - RESTful endpoints                    │
│  - JWT authentication                   │
└─────────────────────────────────────────┘
```

---

## 🌳 Component Tree

```
App
├── Providers (Toast, Auth Init)
│
├── Landing Page (/)
│   └── Static hero + features
│
├── Auth Pages (/auth)
│   ├── Login Page
│   │   └── AuthForm (type: login)
│   └── Signup Page
│       └── AuthForm (type: signup)
│
└── Protected Routes
    ├── Dashboard (/dashboard)
    │   ├── ProtectedRoute
    │   ├── DashboardLayout
    │   │   ├── Navbar
    │   │   └── Content
    │   ├── ProjectList
    │   │   └── ProjectCard (multiple)
    │   └── ProjectFormModal
    │
    └── Project Details (/projects/[id])
        ├── ProtectedRoute
        ├── DashboardLayout
        │   ├── Navbar
        │   └── Content
        ├── StatsCard (x3: total, completed, pending)
        ├── FilterBar
        ├── TaskList
        │   └── TaskCard (multiple)
        └── TaskForm (Modal)
```

---

## 📂 Folder Structure

### Complete Directory Layout

```
getwork_frontend/
│
├── app/                                 # Next.js App Router
│   ├── auth/                           # Authentication pages
│   │   ├── login/
│   │   │   └── page.tsx               # Login page
│   │   └── signup/
│   │       └── page.tsx               # Signup page
│   │
│   ├── dashboard/
│   │   └── page.tsx                   # Projects dashboard
│   │
│   ├── projects/
│   │   └── [id]/
│   │       └── page.tsx               # Dynamic project details page
│   │
│   ├── layout.tsx                     # Root layout
│   ├── page.tsx                       # Landing page
│   ├── providers.tsx                  # App-wide providers
│   └── globals.css                    # Global styles
│
├── components/                         # All React components
│   ├── auth/                          # Authentication components
│   │   ├── AuthForm.tsx              # Shared login/signup form
│   │   └── ProtectedRoute.tsx        # HOC for route protection
│   │
│   ├── layout/                        # Layout components
│   │   ├── Navbar.tsx                # Top navigation bar
│   │   └── DashboardLayout.tsx       # Dashboard wrapper
│   │
│   ├── project/                       # Project-related components
│   │   ├── ProjectCard.tsx           # Single project card
│   │   ├── ProjectList.tsx           # Grid of project cards
│   │   └── ProjectFormModal.tsx      # Create/Edit project modal
│   │
│   ├── task/                          # Task-related components
│   │   ├── TaskCard.tsx              # Single task card
│   │   ├── TaskList.tsx              # List of tasks
│   │   ├── TaskForm.tsx              # Create/Edit task form modal
│   │   └── FilterBar.tsx             # Task filtering UI
│   │
│   ├── stats/                         # Statistics components
│   │   └── StatsCard.tsx             # Statistics display card
│   │
│   └── ui/                            # Base/Primitive UI components
│       ├── Button.tsx                # Button with variants
│       ├── Input.tsx                 # Text input with label
│       ├── Select.tsx                # Dropdown select
│       ├── Textarea.tsx              # Multi-line text input
│       ├── Modal.tsx                 # Modal dialog with blur backdrop
│       ├── Card.tsx                  # Card container
│       ├── Badge.tsx                 # Status/Priority badges
│       └── ConfirmDialog.tsx         # Confirmation dialog
│
├── lib/                               # Utilities and services
│   ├── api/                          # API communication layer
│   │   ├── client.ts                # Axios instance + interceptors
│   │   ├── authApi.ts               # Auth API methods
│   │   ├── projectApi.ts            # Project API methods
│   │   └── taskApi.ts               # Task API methods
│   │
│   └── store/                        # Zustand state stores
│       ├── authStore.ts             # Authentication state
│       ├── projectStore.ts          # Projects state
│       └── taskStore.ts             # Tasks state + filters
│
├── hooks/                            # Custom React hooks
│   └── useDebounce.ts               # Debounce hook for search
│
├── types/                            # TypeScript definitions
│   └── index.ts                     # All type definitions
│
├── middleware.ts                     # Next.js middleware
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── tailwind.config.ts               # Tailwind config
├── next.config.ts                   # Next.js config
└── README.md                        # Setup instructions
```

---

## 📄 Page Structure

### 1. Landing Page (`/`)
- **Purpose:** Marketing/Welcome page
- **Components:** Hero section, features grid
- **Actions:** Navigate to login/signup

### 2. Login Page (`/auth/login`)
- **Purpose:** User authentication
- **Components:** AuthForm (login mode)
- **Actions:** Submit credentials, redirect to dashboard
- **State:** Local form state, Auth store

### 3. Signup Page (`/auth/signup`)
- **Purpose:** User registration
- **Components:** AuthForm (signup mode)
- **Actions:** Submit registration, redirect to dashboard
- **State:** Local form state, Auth store

### 4. Dashboard Page (`/dashboard`)
- **Purpose:** View all projects
- **Protected:** Yes
- **Components:** 
  - ProjectList
  - ProjectCard (repeated)
  - ProjectFormModal
- **Actions:**
  - View projects
  - Create new project
  - Edit project
  - Delete project
  - Navigate to project details
- **State:** Project store

### 5. Project Details Page (`/projects/[id]`)
- **Purpose:** View and manage tasks for a project
- **Protected:** Yes
- **Route:** Dynamic route with project ID
- **Components:**
  - StatsCard (x3)
  - FilterBar
  - TaskList
  - TaskCard (repeated)
  - TaskForm modal
- **Actions:**
  - View tasks
  - Create task
  - Edit task
  - Delete task
  - Filter tasks
  - Search tasks
- **State:** Task store, Project store

---

## 🔌 API Service Setup

### API Client Configuration

**File:** `lib/api/client.ts`

```typescript
- Base URL from environment variable
- withCredentials: true (enables cookie authentication)
- Default headers (Content-Type: application/json)
- Request interceptor: Adds JWT Bearer token from localStorage
- Response interceptor: Handles 401 (auto-logout and redirect)
```

**Security Features:**
- Sends httpOnly cookies automatically with every request
- Bearer token as fallback authentication method
- Automatic token refresh support

### API Service Files

#### 1. **authApi.ts**
```typescript
Methods:
- signup(credentials) → { user, token }
- login(credentials) → { user, token }
- getCurrentUser() → user
- logout() → async (clears httpOnly cookie + localStorage)

Note: Backend also sets httpOnly cookie automatically
```

#### 2. **projectApi.ts**
```typescript
Methods:
- getAll() → Project[]
- getById(id) → Project
- create(data) → Project
- update(id, data) → Project
- delete(id) → void
```

#### 3. **taskApi.ts**
```typescript
Methods:
- getByProject(projectId, filters?) → Task[]
- getById(projectId, taskId) → Task
- create(projectId, data) → Task
- update(projectId, taskId, data) → Task
- delete(projectId, taskId) → void
```

### API Integration Features

✅ **Automatic cookie transmission** (withCredentials: true)
✅ **Bearer token fallback** (from localStorage)
✅ **Automatic logout on 401**
✅ **Error handling with toast notifications**
✅ **Type-safe requests/responses**
✅ **Query parameter building**
✅ **Server-side filtering** (tasks filtered by backend)

---

## 🗄️ State Management

### Zustand Stores

#### 1. **authStore**
```typescript
State:
- user: User | null
- token: string | null
- isAuthenticated: boolean
- isLoading: boolean

Actions:
- setAuth(user, token)
- clearAuth()
- setLoading(loading)
- initAuth() - Restore from localStorage
```

#### 2. **projectStore**
```typescript
State:
- projects: Project[]
- currentProject: Project | null
- isLoading: boolean
- error: string | null

Actions:
- setProjects(projects)
- setCurrentProject(project)
- addProject(project)
- updateProject(id, project)
- removeProject(id)
- setLoading(loading)
- setError(error)
```

#### 3. **taskStore**
```typescript
State:
- tasks: Task[]
- filters: TaskFilters
- isLoading: boolean
- error: string | null

Actions:
- setTasks(tasks)
- addTask(task)
- updateTask(id, task)
- removeTask(id)
- setFilters(filters) - triggers API call with new filters
- setLoading(loading)
- setError(error)

Computed:
- getStats() - Calculate statistics (total, completed, pending)

Note: Filtering happens on backend via API query parameters
```

---

## 🛣️ Routing Plan (Next.js App Router)

### Route Structure

```
├── /                              # Public
│   └── Landing page
│
├── /auth
│   ├── /login                     # Public
│   └── /signup                    # Public
│
├── /dashboard                     # Protected
│   └── Projects list
│
└── /projects/[id]                 # Protected, Dynamic
    └── Project tasks
```

### Protected Route Implementation

**Method:** Client-side guard with `ProtectedRoute` component

**Flow:**
1. Component mounts
2. Check authentication status
3. If not authenticated → redirect to login
4. If authenticated → render children
5. Show loading during check

**Files:**
- `components/auth/ProtectedRoute.tsx` - Guard component
- `middleware.ts` - Server-side middleware (optional enhancement)

### Navigation

**Programmatic:**
```typescript
import { useRouter } from 'next/navigation';
const router = useRouter();
router.push('/dashboard');
```

**Declarative:**
```typescript
import Link from 'next/link';
<Link href="/dashboard">Dashboard</Link>
```

---

## 🎨 Reusable UI Component Plan

### Base Components (`components/ui/`)

#### Button
```typescript
Props:
- variant: 'primary' | 'secondary' | 'danger' | 'ghost'
- size: 'sm' | 'md' | 'lg'
- isLoading: boolean
- All native button props

Features:
- Loading spinner
- Disabled state
- Variant styling
```

#### Input
```typescript
Props:
- label: string
- error: string
- All native input props

Features:
- Label handling
- Error message display
- Focus styles
```

#### Select
```typescript
Props:
- label: string
- error: string
- options: { value, label }[]
- All native select props

Features:
- Dynamic options
- Styled dropdown
```

#### Textarea
```typescript
Props:
- label: string
- error: string
- All native textarea props

Features:
- Auto-resize (optional)
- Character count (optional)
```

#### Modal
```typescript
Props:
- isOpen: boolean
- onClose: () => void
- title: string
- maxWidth: 'sm' | 'md' | 'lg' | 'xl'

Features:
- Escape key to close
- Click outside to close
- Prevent body scroll
- Blur backdrop effect
- Accessible
```

#### ConfirmDialog
```typescript
Props:
- isOpen: boolean
- onClose: () => void
- onConfirm: () => void
- title: string
- message: string
- confirmText?: string
- cancelText?: string
- confirmVariant?: 'danger' | 'primary'

Features:
- Custom confirmation dialogs
- Danger and primary variants
- Icon based on variant
- Blur backdrop effect
```

#### Card
```typescript
Props:
- onClick?: () => void
- className: string

Features:
- Hover effects
- Border styling
```

#### Badge
```typescript
Props:
- type: 'status' | 'priority'
- value: TaskStatus | TaskPriority

Features:
- Color coding
- Rounded pills
```

---

## 🔧 Implementation Details

### Form Validation

**Client-side validation before submission:**
- Required field checks
- Length validations
- Email format
- Real-time error display

**Example:**
```typescript
const validate = () => {
  const errors = {};
  if (!name.trim()) errors.name = 'Required';
  if (name.length < 3) errors.name = 'Min 3 chars';
  return errors;
};
```

### Debounced Search

**Implementation:**
```typescript
// Hook
const debouncedValue = useDebounce(searchTerm, 300);

// Effect
useEffect(() => {
  if (debouncedValue) {
    fetchResults(debouncedValue);
  }
}, [debouncedValue]);
```

### Loading States

**Types:**
1. **Button loading:** Spinner inside button
2. **Page loading:** Full-page spinner
3. **Section loading:** Skeleton or spinner in section

### Error Handling

**Levels:**
1. **API errors:** Caught in try-catch, shown via toast
2. **Form errors:** Inline validation messages
3. **Auth errors:** Redirect to login
4. **Network errors:** Toast notification

### Toast Notifications

**Usage:**
```typescript
import toast from 'react-hot-toast';

toast.success('Operation successful');
toast.error('Operation failed');
toast.loading('Processing...');
```

---

## 🎯 Key Features Breakdown

### 1. Authentication Flow
```
User submits form
  → API call (POST /auth/login or /auth/register)
  → Backend returns { user, token }
  → Backend sets httpOnly cookie (primary auth method)
  → Token stored in localStorage (fallback)
  → User stored in localStorage
  → Update Zustand store (setAuth)
  → Redirect to dashboard
  → Show success toast notification
```

### 2. Project Management
```
Dashboard loads
  → Fetch all projects
  → Display in grid
  → Click "New Project"
  → Modal opens
  → Fill form
  → Submit
  → API call
  → Update store
  → Close modal
  → Show toast
```

### 3. Task Filtering
```
User types in search or changes filter
  → Debounce (300ms for search)
  → Update filters in store (setFilters)
  → useEffect detects filter change
  → API call with query parameters
    GET /projects/:id/tasks?status=X&priority=Y&search=Z
  → Backend filters tasks
  → Update store with filtered results
  → Re-render TaskList
  → Show filtered results

Note: Filtering happens server-side for better performance
```

### 4. Task Statistics
```
Tasks loaded
  → Computed getter calculates:
    - Total: tasks.length
    - Completed: tasks.filter(done)
    - Pending: tasks.filter(!done)
  → Display in StatsCards
```

---

## 🚀 Performance Optimizations

1. **Debounced search** - 300ms delay reduces API calls during typing
2. **Server-side filtering** - Backend handles filtering for large datasets
3. **Computed state** - Stats calculated in Zustand store
4. **Code splitting** - Next.js automatic route-based splitting
5. **Lazy loading** - Components loaded on demand
6. **Memoized callbacks** - useCallback prevents unnecessary re-renders

---

## 🔐 Security Measures

### Cookie-Based Authentication
1. **httpOnly Cookies** - Primary JWT storage (JavaScript cannot access)
2. **SameSite: Strict** - CSRF protection
3. **Secure flag** - HTTPS only in production
4. **30-day expiration** - Automatic token expiry

### Additional Security
5. **Bearer Token Fallback** - localStorage as backup auth method
6. **Protected routes** - Client-side guards with ProtectedRoute component
7. **Axios interceptors** - Automatic token injection and 401 handling
8. **Auto-logout** on 401 - Clears cookies and localStorage
9. **Input validation** - Custom validation functions (no HTML required attributes)
10. **XSS Protection** - httpOnly cookies prevent token theft
11. **CORS with credentials** - Backend allows specific origin only
12. **Environment variables** - API URLs never hardcoded

### Backend Security (integrated)
- Rate limiting (5 attempts per 15 min on auth endpoints)
- Input sanitization (XSS prevention)
- NoSQL injection prevention
- Helmet.js security headers

---

## 📚 Development Guidelines

### Adding a New Page
1. Create file in `app/` directory
2. Add to routing structure
3. Wrap with `ProtectedRoute` if needed
4. Add to navigation

### Adding a New Component
1. Create in appropriate `components/` subfolder
2. Export from component file
3. Add TypeScript types
4. Document props

### Adding a New API Endpoint
1. Add method to appropriate API file
2. Define types in `types/index.ts`
3. Handle errors
4. Update store if needed

### Adding a New Store
1. Create in `lib/store/`
2. Define state and actions
3. Export hooks
4. Use in components

---
