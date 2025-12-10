# GetWork - Mini Project Management Frontend

A modern, full-featured project and task management application built with Next.js 16, TypeScript, and Tailwind CSS.

## 📸 Screenshots

### Login Screen
![Login Screen](./Screens_UI/Login_screen.png)

### Signup Screen
![Signup Screen](./Screens_UI/Signup_screen.png)

### Main Dashboard
![Main Dashboard](./Screens_UI/Main%20Dashboard.png)

### Project Tasks
![Project Tasks](./Screens_UI/Project_tasks.png)

### Edit Tasks
![Edit Tasks](./Screens_UI/Edit_tasks.png)

---

## 🚀 Features

### Authentication
- ✅ User registration and login with JWT
- ✅ **Secure httpOnly cookies** for token storage (XSS protection)
- ✅ Bearer token authentication as fallback
- ✅ Protected routes with client-side guards
- ✅ Persistent sessions with automatic token refresh
- ✅ CSRF protection via SameSite cookies

### Project Management
- ✅ Create, read, update, and delete projects
- ✅ Project listing with cards
- ✅ Project details view
- ✅ Modal-based forms

### Task Management
- ✅ Create, read, update, and delete tasks
- ✅ Task properties: title, description, status, priority, due date
- ✅ Status tracking (todo, in-progress, done)
- ✅ Priority levels (low, medium, high)
- ✅ Due date management

### Filtering & Search
- ✅ Filter tasks by status
- ✅ Filter tasks by priority
- ✅ Real-time search with debouncing
- ✅ Clear filters functionality

### Dashboard & Analytics
- ✅ Project overview dashboard
- ✅ Task statistics (total, completed, pending)
- ✅ Visual stats cards with icons

### UI/UX
- ✅ Modern, responsive design with Tailwind CSS
- ✅ Toast notifications for user feedback
- ✅ Loading states for all async operations
- ✅ Error handling with user-friendly messages
- ✅ Client-side form validation
- ✅ Disabled buttons during pending requests
- ✅ Custom confirmation dialogs
- ✅ Blur backdrop effects on modals

## 📁 Project Structure

```
getwork_frontend/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── login/page.tsx        # Login page
│   │   └── signup/page.tsx       # Signup page
│   ├── dashboard/page.tsx        # Projects dashboard
│   ├── projects/[id]/page.tsx    # Project details & tasks
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   ├── providers.tsx             # App providers (Toast, Auth init)
│   └── globals.css               # Global styles
├── components/                   # Reusable components
│   ├── auth/                     # Authentication components
│   │   ├── AuthForm.tsx          # Shared login/signup form
│   │   └── ProtectedRoute.tsx    # Route protection HOC
│   ├── layout/                   # Layout components
│   │   ├── Navbar.tsx            # Navigation bar
│   │   └── DashboardLayout.tsx   # Dashboard wrapper
│   ├── project/                  # Project components
│   │   ├── ProjectCard.tsx       # Project card
│   │   ├── ProjectList.tsx       # Project grid/list
│   │   └── ProjectFormModal.tsx  # Create/edit project modal
│   ├── task/                     # Task components
│   │   ├── TaskCard.tsx          # Task card
│   │   ├── TaskList.tsx          # Task list
│   │   ├── TaskForm.tsx          # Create/edit task form
│   │   └── FilterBar.tsx         # Task filters
│   ├── stats/                    # Statistics components
│   │   └── StatsCard.tsx         # Stats display card
│   └── ui/                       # Base UI components
│       ├── Button.tsx            # Button component
│       ├── Input.tsx             # Input field
│       ├── Select.tsx            # Select dropdown
│       ├── Textarea.tsx          # Textarea field
│       ├── Modal.tsx             # Modal dialog
│       ├── Card.tsx              # Card container
│       └── Badge.tsx             # Status/priority badges
├── lib/                          # Utilities and services
│   ├── api/                      # API service layer
│   │   ├── client.ts             # Axios instance with interceptors
│   │   ├── authApi.ts            # Authentication API calls
│   │   ├── projectApi.ts         # Project API calls
│   │   └── taskApi.ts            # Task API calls
│   └── store/                    # Zustand state management
│       ├── authStore.ts          # Auth state
│       ├── projectStore.ts       # Projects state
│       └── taskStore.ts          # Tasks state
├── hooks/                        # Custom React hooks
│   └── useDebounce.ts            # Debounce hook for search
├── types/                        # TypeScript type definitions
│   └── index.ts                  # All type definitions
├── middleware.ts                 # Next.js middleware
└── package.json                  # Dependencies
```

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast
- **Date Handling:** date-fns

## 📦 Installation

### Prerequisites
- Node.js 20+ 
- npm or yarn
- Backend API running (see backend setup)

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd get_work/getwork_frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```
Adjust the API URL to match your backend server.

4. **Run the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🌐 API Integration

### Configuration
The API base URL is configured via environment variable:
- **Development:** Set in `.env.local`
- **Production:** Set in your hosting platform's environment variables

**Important:** The frontend uses `withCredentials: true` to send cookies with every request. Make sure your backend CORS configuration allows credentials:
```javascript
// Backend CORS configuration
cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true
})
```

### API Endpoints Expected

**Authentication:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

**Projects:**
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

**Tasks:**
- `GET /api/projects/:projectId/tasks` - Get all tasks (with optional filters)
- `POST /api/projects/:projectId/tasks` - Create task
- `GET /api/projects/:projectId/tasks/:taskId` - Get task by ID
- `PUT /api/projects/:projectId/tasks/:taskId` - Update task
- `DELETE /api/projects/:projectId/tasks/:taskId` - Delete task

### Authentication Flow
1. User logs in or signs up
2. Backend returns JWT token and user data
3. **Token stored in httpOnly cookie** (primary, secure from XSS)
4. Token also stored in localStorage (fallback)
5. Axios automatically sends cookie with `withCredentials: true`
6. Axios interceptor adds Bearer token from localStorage as backup
7. On 401 response, user is automatically redirected to login

### Security Features
- **httpOnly Cookies:** JWT tokens stored in httpOnly cookies that JavaScript cannot access
- **XSS Protection:** Cookies prevent token theft via cross-site scripting
- **CSRF Protection:** SameSite cookie policy prevents cross-site request forgery
- **Rate Limiting:** Backend implements rate limiting on auth endpoints
- **Input Sanitization:** All user inputs are sanitized on both client and server
- **NoSQL Injection Prevention:** Protected against MongoDB injection attacks
- **Secure Headers:** Helmet.js sets security HTTP headers

## 🎨 Component Architecture

### State Management (Zustand)
- **authStore:** User authentication state
- **projectStore:** Projects list and current project
- **taskStore:** Tasks list, filters, and computed stats

### Reusable UI Components
All UI components are fully typed with TypeScript and accept standard HTML props:
- `Button` - With loading states and variants
- `Input` - With labels and error messages
- `Select` - Dropdown with options
- `Textarea` - Multi-line input
- `Modal` - Accessible modal dialogs
- `Card` - Container component
- `Badge` - Status and priority indicators

### Protected Routes
The `ProtectedRoute` component:
- Checks authentication status on mount
- Redirects to login if not authenticated
- Shows loading state during check
- Wraps all dashboard and project pages

## 📱 Routing Structure

```
/                      - Landing page
/auth/login            - Login page
/auth/signup           - Signup page
/dashboard             - Projects dashboard (protected)
/projects/[id]         - Project details & tasks (protected)
```

## 🎯 Key Features Implementation

### Debounced Search
Uses custom `useDebounce` hook to prevent excessive API calls during search input.

### Form Validation
Client-side validation before submission:
- Required fields
- Minimum length checks
- Email format validation
- Real-time error display

### Loading States
All async operations show loading indicators:
- Button spinners during submission
- Page-level loading for data fetching
- Disabled UI during operations

### Error Handling
Comprehensive error handling:
- API error interceptors
- User-friendly error messages
- Toast notifications
- Form-level error display

### Filtering System
Multi-criteria filtering:
- Status filter (todo/in-progress/done)
- Priority filter (low/medium/high)
- Text search (title and description)
- Client-side computed filtering

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
1. Build the application: `npm run build`
2. Set environment variables in your hosting platform
3. Deploy the `.next` folder and `package.json`
4. Run `npm run start` on the server

### Environment Variables for Production
```env
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
```

---

## 🔒 Security Best Practices Implemented

### Cookie-Based Authentication
- **httpOnly:** Cookies are not accessible via JavaScript (prevents XSS attacks)
- **Secure:** Cookies are only sent over HTTPS in production
- **SameSite:** Strict same-site policy prevents CSRF attacks
- **Expiration:** 30-day automatic expiration

### API Security
- **CORS:** Configured to allow only specific origins with credentials
- **Rate Limiting:** 5 login attempts per 15 minutes to prevent brute force
- **Input Validation:** All inputs validated on both client and server
- **Sanitization:** XSS and NoSQL injection prevention
- **Error Handling:** No sensitive information leaked in error messages

### Frontend Security
- **Protected Routes:** Client-side route guards redirect unauthorized users
- **Token Fallback:** Bearer token in localStorage as backup authentication
- **Auto Logout:** Automatic logout on 401 responses
- **Secure Storage:** Sensitive data never stored in plain JavaScript

---

## 📚 Additional Documentation

- **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)** - Complete architecture and implementation details
- **[QUICK_START.md](./QUICK_START.md)** - 5-minute quick start guide

