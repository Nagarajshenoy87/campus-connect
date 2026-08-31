# CAMPUS CONNECT – Modern MERN Stack Campus Placement Portal

A centralized, professional web application where students can create profiles, view campus placement opportunities, apply for job drives, and track application statuses. Placement administrators can manage students, partner companies, job drives, and update student application statuses.

---

## 🌟 Technology Stack

* **MongoDB**: Database with Mongoose ORM for user profiles, companies, job drives, and applications.
* **Express.js**: Node.js web server framework providing RESTful API endpoints.
* **React.js**: Modern SPA frontend built with Vite, Tailwind CSS, Lucide Icons, and Context API.
* **Node.js**: Backend JavaScript runtime.
* **JWT (JSON Web Tokens)**: Secure token-based authentication.
* **bcryptjs**: Password hashing for secure user storage.

---

## 🔑 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@campusconnect.com` | `admin123` |
| **Student** | `student@example.com` | `student123` |

---

## 🚀 Quick Setup & Execution Instructions

### 1. Install Dependencies

In the root directory, install server and client packages:

```bash
# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 2. Seed Database

Populate realistic demo companies, job opportunities, student profiles, and application statuses:

```bash
cd server
npm run seed
```

### 3. Start the Backend Server & Frontend Client

Run server and client concurrently or separately:

**Option A (Concurrent from Root)**:
```bash
npm run dev
```

**Option B (Separate Terminals)**:
* Terminal 1 (Backend Server):
  ```bash
  cd server
  npm start
  ```
  *(Runs on `http://localhost:5000`)*

* Terminal 2 (Frontend Client):
  ```bash
  cd client
  npm run dev
  ```
  *(Runs on `http://localhost:3000`)*

---

## 📂 Project Structure

```
n:/student-placement/
├── server/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup
│   ├── models/
│   │   ├── User.js               # Mongoose schema for Student & Admin users
│   │   ├── Company.js            # Mongoose schema for Corporate Hiring Partners
│   │   ├── Job.js                # Mongoose schema for Campus Placement Drives
│   │   └── Application.js        # Mongoose schema for Applications (with compound index)
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, and token generation
│   │   ├── userController.js     # Profile retrieval, updates, and student directory
│   │   ├── companyController.js  # CRUD operations for partner companies
│   │   ├── jobController.js      # CRUD operations and search/filtering for jobs
│   │   ├── applicationController.js # Job application submission and status updates
│   │   └── adminController.js    # Dashboard summary statistics
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── companyRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification middleware
│   │   ├── roleMiddleware.js     # Authorization checks ('student' vs 'admin')
│   │   └── errorMiddleware.js    # Global error handlers
│   ├── seed.js                   # Pre-populates realistic database records
│   ├── index.js                  # Main Express API entry point
│   ├── package.json
│   └── .env
├── client/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication and user state provider
│   │   ├── services/
│   │   │   └── api.js            # Axios instance with JWT interceptor
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Top header with role-based links
│   │   │   ├── StatCard.jsx      # Clean summary metric cards
│   │   │   ├── JobCard.jsx       # Placement drive opportunity cards
│   │   │   ├── ApplicationCard.jsx # Application tracking card with status badges
│   │   │   ├── ProtectedRoute.jsx # Route authorization wrapper
│   │   │   ├── Modal.jsx         # Reusable form dialog
│   │   │   └── Loader.jsx        # Loading indicator
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx   # Hero section & feature highlights
│   │   │   ├── Login.jsx         # Sign in with role redirection
│   │   │   ├── Register.jsx      # Student registration form
│   │   │   ├── StudentDashboard.jsx # Greeting, 4 summary cards, recent drives
│   │   │   ├── AdminDashboard.jsx # Overview metrics & recent applications table
│   │   │   ├── Opportunities.jsx # Searchable & filterable job drives
│   │   │   ├── JobDetails.jsx    # Complete drive info & Apply button
│   │   │   ├── MyApplications.jsx# Application status timeline
│   │   │   ├── Profile.jsx       # Personal, academic, skills, resume profile
│   │   │   ├── ManageJobs.jsx    # Admin job CRUD
│   │   │   ├── ManageCompanies.jsx # Admin company CRUD
│   │   │   ├── ManageApplications.jsx # Admin application review & status manager
│   │   │   └── ManageStudents.jsx # Admin student directory
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 📡 REST API Specifications

### Authentication Routes (`/api/auth`)
* `POST /api/auth/register` – Public student registration (forces role to `student`).
* `POST /api/auth/login` – Authenticates user credentials & returns JWT token.
* `GET /api/auth/me` – Retrieves current logged-in user details (Protected).

### User Routes (`/api/users`)
* `GET /api/users/profile` – Gets current student profile details (Protected).
* `PUT /api/users/profile` – Updates personal info, academic details, skills, resume link (Protected).
* `GET /api/users/students` – Lists registered students (Admin Only).

### Company Routes (`/api/companies`)
* `GET /api/companies` – Gets all hiring partner companies.
* `GET /api/companies/:id` – Gets single company details.
* `POST /api/companies` – Adds a new hiring company (Admin Only).
* `PUT /api/companies/:id` – Updates company details (Admin Only).
* `DELETE /api/companies/:id` – Removes a company (Admin Only).

### Job Routes (`/api/jobs`)
* `GET /api/jobs` – Returns job drives (Supports query parameters `search`, `location`, `jobType`).
* `GET /api/jobs/:id` – Returns job details populated with company information.
* `POST /api/jobs` – Creates a placement drive (Admin Only).
* `PUT /api/jobs/:id` – Updates a placement drive (Admin Only).
* `DELETE /api/jobs/:id` – Removes a placement drive (Admin Only).

### Application Routes (`/api/applications`)
* `POST /api/applications` – Submits job application (Student Only, prevents duplicates).
* `GET /api/applications/my-applications` – Returns current student's applications (Student Only).
* `GET /api/applications` – Returns all student applications (Admin Only).
* `PUT /api/applications/:id/status` – Updates application status to `Applied`, `Shortlisted`, `Rejected`, or `Selected` (Admin Only).

---

## 💡 Interview & Viva Discussion Guide

1. **How is Security & Authentication Handled?**
   Passwords are hashed asynchronously using `bcrypt.js` before saving to MongoDB. Upon successful login, the server issues a signed JWT token containing the user's `id` and `role`. The frontend stores this token and sends it in the `Authorization: Bearer <token>` header for all subsequent API requests.

2. **How is Role-Based Authorization Implemented?**
   The backend uses `authMiddleware.js` to decode the JWT token and `roleMiddleware.js` to ensure students cannot access admin routes (e.g. creating jobs or modifying statuses). On the frontend, `ProtectedRoute.jsx` checks the user role from `AuthContext` before rendering restricted pages.

3. **How does the system prevent Duplicate Applications?**
   The `Application` Mongoose model enforces a compound unique index on `{ student: 1, job: 1 }`. Additionally, the controller checks existing applications in MongoDB before creating a new record, and the frontend disables the Apply button for already-applied jobs.

---

## 🎨 UI/UX Design Principles
* Clean, professional Indigo & Slate palette.
* Intuitive spacing and modern rounded card containers.
* Color-coded status badges: `Applied` (Indigo), `Shortlisted` (Amber), `Rejected` (Red), `Selected` (Green).
* Responsive layout optimized for desktop, tablet, and mobile browsers.
