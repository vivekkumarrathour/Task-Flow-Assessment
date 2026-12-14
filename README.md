# TaskFlow — Frigga Cloud Labs MERN Assessment

A complete, professional task management application built with the MERN stack (MongoDB, Express.js, React, Node.js). Features user authentication, task management with priorities and categories, dashboard analytics, and a modern responsive UI.

## 🚀 Features

### Authentication
- **User Registration & Login** — Secure account creation and authentication
- **JWT Token Authentication** — Stateless authentication with HTTP-only compatible tokens
- **Password Hashing** — PBKDF2 with SHA-512 (100,000 iterations) for secure password storage
- **Protected Routes** — Server-side and client-side route protection
- **User Data Isolation** — Each user only accesses their own tasks

### Task Management
- **Full CRUD Operations** — Create, read, update, delete tasks
- **Task Properties** — Title, description, priority (Low/Medium/High), status (Pending/In Progress/Completed), category, due date
- **Mark Complete** — One-click task completion with timestamp tracking
- **Search & Filter** — Real-time search by title/description, filter by status, priority, category
- **Sorting** — Sort by date, priority, title, due date (ascending/descending)
- **Pagination** — Efficient pagination for large task lists
- **Form Validation** — Client and server-side validation with clear error messages

### Dashboard Analytics
- **Statistics Overview** — Total, completed, pending, in-progress, and overdue task counts
- **Completion Percentage** — Visual progress bar with percentage
- **Recent Tasks** — Quick access to 5 most recently created tasks
- **Upcoming Deadlines** — Next 5 tasks due soon (excluding completed)

### User Profile
- **View/Update Profile** — Name and email management with validation
- **Change Password** — Secure password update with current password verification
- **Account Info** — Member since date display
- **Danger Zone** — Account deletion with confirmation

### UI/UX
- **Modern SaaS Design** — Inspired by Linear, Notion, and Todoist
- **Responsive Layout** — Works on desktop, tablet, and mobile
- **Collapsible Sidebar** — Space-efficient navigation
- **Loading States** — Skeleton loaders and spinners
- **Empty States** — Helpful guidance when no data exists
- **Error Handling** — User-friendly error messages
- **Smooth Animations** — CSS transitions and keyframe animations
- **Accessibility** — ARIA labels, semantic HTML, keyboard navigation

## 🛠 Technology Stack

### Backend
- **Node.js** — JavaScript runtime
- **Express.js** — Web framework
- **MongoDB** — NoSQL database (MongoDB Atlas)
- **Mongoose** — ODM for MongoDB
- **Custom JWT Implementation** — Native crypto module (no external dependencies)
- **PBKDF2 Password Hashing** — Native crypto module
- **dotenv** — Environment configuration
- **cors** — Cross-origin resource sharing
- **nodemon** — Development auto-reload

### Frontend
- **React 19** — UI library
- **Vite** — Build tool and dev server
- **Custom Router** — Lightweight client-side routing (no external deps)
- **Context API** — State management
- **CSS Custom Properties** — Design system with variables
- **Vanilla CSS** — No CSS frameworks, fully custom design system

## 📁 Folder Structure

```
taskflow/
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx
│   │   ├── context/           # React Context providers
│   │   │   ├── AuthContext.jsx
│   │   │   └── TaskContext.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Tasks.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/          # API service layer
│   │   │   └── api.js
│   │   ├── utils/             # Utility functions
│   │   │   ├── date.js
│   │   │   └── router.js
│   │   ├── styles/            # Global styles
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env
│
├── server/                    # Express backend
│   ├── config/                # Configuration files
│   ├── controllers/           # Route controllers
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/                # Mongoose models
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── utils/                 # Utility functions
│   │   └── jwt.js
│   ├── index.js               # Entry point
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🏗 Architecture Explanation

### Backend Architecture
The backend follows a **modular MVC-like structure** with clear separation of concerns:

1. **Entry Point** (`index.js`) — Initializes Express, connects to MongoDB, registers routes
2. **Routes** (`routes/`) — Define API endpoints, apply middleware
3. **Controllers** (`controllers/`) — Handle business logic, interact with models
4. **Models** (`models/`) — Define data schemas, validation, and methods
5. **Middleware** (`middleware/`) — Cross-cutting concerns (auth, error handling)
6. **Utils** (`utils/`) — Reusable utilities (custom JWT, etc.)

**Key Design Decisions:**
- **No external auth libraries** — Implemented JWT and password hashing using Node.js `crypto` module to avoid supply chain risks and dependency issues
- **Centralized error handling** — Single error handler middleware catches all errors
- **User-scoped queries** — All task queries automatically filter by authenticated user ID
- **Database indexes** — Compound indexes on user+status, user+dueDate, user+priority for query performance
- **Virtual fields** — `isOverdue` virtual computed on the fly

### Frontend Architecture
The frontend uses **React Context for state management** with a custom lightweight router:

1. **AuthContext** — Manages authentication state, login/register/logout
2. **TaskContext** — Manages tasks, filters, pagination, stats, and CRUD operations
3. **Custom Router** — Minimal router implementation (~150 lines) avoiding react-router-dom dependency
4. **Component Structure** — Layout components (Sidebar, Header, Layout) + Page components
5. **API Service** — Centralized API client with automatic token management

**Key Design Decisions:**
- **Zero external routing dependency** — Custom router eliminates network dependency issues
- **Design system via CSS variables** — Consistent theming, easy maintenance
- **Compound components** — Modal, dropdown, tabs built with composition
- **Optimistic updates** — UI updates immediately, syncs with server

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

```bash
cd server

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start development server
npm run dev

# Or start production server
npm start
```

### Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your API URL (default: http://localhost:5000/api)

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

#### Server (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRE=30d
```

#### Client (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🏃 Running the Application

### Development Mode (Both Frontend & Backend)

Open two terminal windows:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# Frontend runs on http://localhost:5173 (Vite default)
```

### Production Build

```bash
# Build frontend
cd client
npm run build
# Output in client/dist/

# Serve with backend (configure Express static middleware)
# Or deploy client/dist to Netlify/Vercel and backend to Railway/Render
```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| PUT | `/api/auth/profile` | Update profile | Private |
| PUT | `/api/auth/change-password` | Change password | Private |

### Tasks
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/tasks` | Get all tasks (with query params) | Private |
| GET | `/api/tasks/:id` | Get single task | Private |
| POST | `/api/tasks` | Create task | Private |
| PUT | `/api/tasks/:id` | Update task | Private |
| DELETE | `/api/tasks/:id` | Delete task | Private |
| GET | `/api/tasks/stats/dashboard` | Get dashboard statistics | Private |
| GET | `/api/tasks/categories` | Get user's categories | Private |

### Task Query Parameters
```
GET /api/tasks?page=1&limit=10&search=query&status=Pending&priority=High&category=Work&sortBy=createdAt&sortOrder=desc
```

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| search | string | "" | Search in title/description |
| status | string | "" | Filter: Pending, In Progress, Completed |
| priority | string | "" | Filter: Low, Medium, High |
| category | string | "" | Filter by category |
| sortBy | string | "createdAt" | Sort field |
| sortOrder | string | "desc" | asc or desc |

### Response Format
```json
// Success
{
  "success": true,
  "data": {},
  "pagination": {}
}

// Error
{
  "success": false,
  "message": "Error description"
}
```

## 🧪 Testing Workflows

### Manual Testing Checklist

#### Authentication
- [ ] Register new user with valid data
- [ ] Register with existing email → shows error
- [ ] Register with short password → shows validation error
- [ ] Login with correct credentials → redirects to dashboard
- [ ] Login with wrong password → shows error
- [ ] Login with non-existent email → shows error
- [ ] Access protected route without token → redirects to login
- [ ] Token expires → automatic logout
- [ ] Logout clears token and redirects to login

#### Task Management
- [ ] Create task with all fields
- [ ] Create task with only required fields (title)
- [ ] Edit task — change all properties
- [ ] Mark task complete → status updates, completedAt set
- [ ] Delete task → confirmation dialog, task removed
- [ ] Search tasks by title/description
- [ ] Filter by status, priority, category
- [ ] Sort by different fields and orders
- [ ] Pagination works correctly
- [ ] Due date overdue highlighting works

#### Dashboard
- [ ] Stats match actual task counts
- [ ] Completion percentage calculates correctly
- [ ] Recent tasks show latest 5
- [ ] Upcoming deadlines show next 5 non-completed
- [ ] Empty states display when no tasks

#### User Profile
- [ ] Profile displays current user info
- [ ] Update name/email works
- [ ] Change password with correct current password works
- [ ] Change password with wrong current password fails
- [ ] Password confirmation validation works
- [ ] Account deletion confirmation works

#### Data Isolation
- [ ] User A cannot see User B's tasks
- [ ] User A cannot edit User B's tasks
- [ ] API returns 404 for other users' task IDs

## 📸 Screenshots

<img width="1915" height="871" alt="image" src="https://github.com/user-attachments/assets/b439ad33-6f5a-4366-a735-351d8f9b6d64" />
<img width="1917" height="877" alt="image" src="https://github.com/user-attachments/assets/02247abc-2d3c-4991-bc6a-8d8cc331d109" />
<img width="1915" height="870" alt="image" src="https://github.com/user-attachments/assets/e98bcfdf-031a-476b-9782-5e1bcec8a24b" />
<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/0fa1ef7b-b1a2-4332-a0d1-1ce71f90a20a" />
<img width="1917" height="867" alt="image" src="https://github.com/user-attachments/assets/e1fbcbcb-2561-4fcd-936c-4b0b50797cef" />
<img width="1917" height="871" alt="image" src="https://github.com/user-attachments/assets/2180f78d-e05e-4b2d-b7a2-9169510bea69" />


> here are the screenshots of application pages :-
> - Login/Register pages
> - Dashboard with stats
> - Task list with filters
> - Task modal (create/edit)
> - Profile page tabs

## ⚠️ Known Limitations

1. **No Email Verification** — Users can register with any email format
2. **No Password Reset** — Forgot password flow not implemented
3. **No Real-time Updates** — Changes require manual refresh (no WebSockets)
4. **No File Attachments** — Tasks cannot have file uploads
5. **No Team/Shared Tasks** — Single-user only, no collaboration features
6. **No Task Comments/Activity Log** — Only basic CRUD
7. **Custom JWT Implementation** — Not using battle-tested library (educational purpose)
8. **No Rate Limiting** — API endpoints not protected against abuse
9. **No Automated Tests** — Manual testing only
10. **MongoDB Atlas Required** — No local MongoDB fallback configured

## 🤖 AI Development Experience

This project was developed with AI assistance, including Code0 VS Code Extension. The following sections describe the development activities and AI-assisted workflows used during implementation:

### 1. **Backend Architecture Design & Implementation**
- Designed modular folder structure (config, models, controllers, routes, middleware, utils)
- Implemented Mongoose schemas with validation, indexes, and virtual fields
- Built custom JWT authentication using Node.js `crypto` module (HS256, base64url encoding)
- Implemented PBKDF2 password hashing (100k iterations, SHA-512) without bcrypt dependency
- Created centralized error handling middleware for validation, duplicate keys, JWT errors

### 2. **RESTful API Development**
- Designed consistent API response format with success/error envelopes
- Implemented query parameters for search, filter, sort, pagination
- Built dashboard statistics endpoint with parallel Promise.all queries
- Added user-scoped database queries for data isolation
- Created profile and password change endpoints with validation

### 3. **Frontend State Management & Routing**
- Built custom React Context providers (AuthContext, TaskContext) for global state
- Implemented lightweight client-side router (~150 lines) supporting nested routes, navigation guards
- Created API service class with automatic token management and error handling
- Designed optimistic UI updates for task operations

### 4. **Design System & Component Library**
- Created comprehensive CSS custom properties design system (colors, spacing, shadows, radii, transitions)
- Built accessible components: Sidebar (collapsible), Header (user dropdown), Modal, Tabs, Form inputs
- Implemented responsive breakpoints (1024px, 640px) with mobile-first approach
- Added loading skeletons, empty states, error boundaries

### 5. **Integration & Debugging**
- Connected frontend to backend APIs with proper CORS configuration
- Debugged MongoDB connection issues and environment variable handling
- Fixed custom router edge cases (navigation guards, nested routes)
- Resolved CSS specificity conflicts in design system
- Verified user data isolation across all endpoints

### 6. **Documentation & Polish**
- Wrote comprehensive README with architecture explanation
- Documented all API endpoints with parameters and examples
- Created environment variable templates
- Added inline code comments for complex logic

---

## 📄 License

This project was created for the Frigga Cloud Labs Software Developer Intern assessment.

## 👨‍💻 Author

Developed as part of Frigga Cloud Labs MERN Stack Assessment.
