# Gym Workout Program — Database Management System

A full-stack **Gym Workout Program DBMS** built as an academic project demonstrating relational database design with a working web interface. The system manages gym members, trainers, workout/diet plans, attendance, progress tracking, feedback, and reward points — all backed by a **MySQL** database with stored procedures, triggers, views, and role-based access control.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Database Schema](#database-schema)
- [Prerequisites](#prerequisites)
- [Setup & Installation](#setup--installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Default Credentials](#default-credentials)
- [About `app.js`](#about-appjs)
- [License](#license)

---

## Features

| Area | Details |
|---|---|
| **Role-Based Access** | Three roles — Admin, Trainer, Member — each with a dedicated dashboard |
| **Member Management** | Registration, profile, BMI tracking, goal setting |
| **Trainer Management** | Specialization, experience, assigned members |
| **Workout & Diet Plans** | Full CRUD with difficulty levels, calorie targets, goal mapping |
| **Plan Assignment** | Assign workout + diet + trainer to a member via stored procedure (`AssignPlan`) |
| **Attendance** | Mark daily attendance with session slots; duplicate-safe |
| **Progress Tracking** | Weekly weight, BMI (auto-calculated via trigger), body measurements |
| **Feedback System** | Members rate trainers; notifications created automatically via trigger |
| **Reward Points** | +10 points per attended session (trigger-driven); level system |
| **Audit Log** | Automatic logging for weight changes, BMI improvements, rewards |
| **Views** | `MemberInfo` and `TopPerformers` database views |
| **DCL** | Pre-configured MySQL users with granular privileges |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Database** | MySQL 8+ |
| **Backend** | Node.js, Express 5, mysql2, bcrypt, JWT |
| **Frontend** | React 19, Vite 7, React Router 7, TailwindCSS 4, Framer Motion, Recharts |
| **Auth** | JWT-based (Bearer token) |

---

## Architecture

```
┌──────────────┐      HTTP/JSON       ┌──────────────┐      SQL        ┌───────────┐
│   React SPA  │  ◄──────────────────► │  Express API │ ◄─────────────► │  MySQL 8  │
│  (Vite dev)  │   localhost:5173      │  :4000       │                 │  gymdb    │
└──────────────┘                       └──────────────┘                 └───────────┘
```

---

## Database Schema

The schema (`Gym_Workout_DBMS.sql`) creates 10 tables, 2 views, 2 stored procedures, 5 triggers, and 3 database users:

**Core Tables:** `role`, `login`, `trainer`, `customer`
**Plans:** `workout_plan`, `diet_plan`, `assignments`
**Tracking:** `attendance`, `progress`, `feedback`
**Supporting:** `reward_points`, `audit_log`, `notifications`

**Stored Procedures:** `AssignPlan`, `GetMemberSummary`
**Views:** `MemberInfo`, `TopPerformers`
**Triggers:** BMI auto-calc, weight-change audit, attendance rewards, BMI-improvement logging, feedback notifications

---

## Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- **MySQL** 8+ (running and accessible)

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/gym-workout-dbms.git
cd gym-workout-dbms
```

### 2. Set up the database

Open MySQL as root and run the full schema script:

```bash
mysql -u root -p < Gym_Workout_DBMS.sql
```

This creates the `gymdb` database, all tables, sample data, procedures, triggers, views, and users.

> **Quick alternative:** If you just need the database and user created, run `backend/QUICK_SETUP.sql` first, then the full script.

### 3. Configure backend environment

```bash
cd backend
cp .env.backup .env
```

Edit `backend/.env` to match your MySQL setup:

```env
PORT=4000
DB_HOST=localhost
DB_USER=gym_admin
DB_PASSWORD=StrongAdminPw
DB_NAME=gymdb
JWT_SECRET=supersecretkey
```

### 4. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

## Running the Application

Start both servers in separate terminals:

```bash
# Terminal 1 — Backend API
cd backend
npm run dev
# → API listening on http://localhost:4000

# Terminal 2 — Frontend dev server
cd frontend
npm run dev
# → Vite dev server on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## Project Structure

```
.
├── Gym_Workout_DBMS.sql          # Full MySQL schema (tables, views, procedures, triggers, DCL)
├── app.js                        # Standalone React single-file app (see note below)
├── backend/
│   ├── .env.backup               # Template environment variables
│   ├── QUICK_SETUP.sql           # Minimal DB + user creation script
│   ├── package.json
│   └── src/
│       ├── index.js              # Express server entry point
│       ├── db.js                 # MySQL connection pool
│       ├── middleware/
│       │   └── auth.js           # JWT authentication middleware
│       └── routes/
│           ├── auth.js           # POST /register, POST /login
│           ├── plans.js          # CRUD for workout & diet plans
│           ├── assignments.js    # Plan assignment (calls stored procedure)
│           ├── attendance.js     # GET/POST attendance records
│           ├── progress.js       # GET/POST progress entries
│           ├── feedback.js       # GET/POST feedback + notifications
│           └── stats.js          # Overview stats, rewards, audit log, views, member summary
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.cjs
    ├── eslint.config.js
    └── src/
        ├── main.jsx              # App entry (BrowserRouter + AuthProvider)
        ├── App.jsx               # Root component with route definitions
        ├── index.css             # TailwindCSS imports + theme variables
        ├── App.css               # Unused Vite boilerplate (kept for import)
        ├── context/
        │   └── AuthContext.jsx   # React context for auth state + JWT token
        ├── services/
        │   └── api.js            # Axios instance with auth interceptor
        ├── mocks/
        │   └── mockApi.js        # Dev-only mock adapter (for offline testing)
        ├── routes/
        │   └── ProtectedRoute.jsx  # Route guard component
        ├── components/common/
        │   ├── Navbar.jsx        # Top navigation bar
        │   ├── Sidebar.jsx       # Side navigation menu
        │   ├── Card.jsx          # Reusable card container
        │   ├── FormInput.jsx     # Reusable labeled input
        │   ├── HeroBanner.jsx    # Hero section component
        │   ├── Modal.jsx         # Animated modal dialog
        │   └── ProfileMenu.jsx   # User dropdown menu
        └── pages/
            ├── HomePage.jsx
            ├── TrainersPage.jsx
            ├── MembersPage.jsx
            ├── WorkoutPlansPage.jsx
            ├── DietPlansPage.jsx
            ├── AttendancePage.jsx
            ├── ProgressPage.jsx
            ├── FeedbackPage.jsx
            ├── ReportsPage.jsx
            ├── NotificationsPanel.jsx
            ├── auth/
            │   ├── LoginPage.jsx
            │   ├── RegisterPage.jsx
            │   └── ProfilePage.jsx
            └── dashboard/
                └── DashboardPage.jsx
```

---

## API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new member/trainer | No |
| `POST` | `/api/auth/login` | Login, returns JWT | No |
| `GET` | `/api/health` | Health check | No |
| `GET` | `/api/plans/workout` | List workout plans | JWT |
| `POST` | `/api/plans/workout` | Create workout plan | JWT |
| `PUT` | `/api/plans/workout/:id` | Update workout plan | JWT |
| `DELETE` | `/api/plans/workout/:id` | Delete workout plan | JWT |
| `GET` | `/api/plans/diet` | List diet plans | JWT |
| `POST` | `/api/plans/diet` | Create diet plan | JWT |
| `PUT` | `/api/plans/diet/:id` | Update diet plan | JWT |
| `DELETE` | `/api/plans/diet/:id` | Delete diet plan | JWT |
| `POST` | `/api/assignments/assign` | Assign plan (calls `AssignPlan` procedure) | JWT |
| `GET` | `/api/attendance` | Query attendance records | JWT |
| `POST` | `/api/attendance` | Mark attendance | JWT |
| `GET` | `/api/progress` | Query progress records | JWT |
| `POST` | `/api/progress` | Add progress entry | JWT |
| `GET` | `/api/feedback` | Query feedback | JWT |
| `POST` | `/api/feedback` | Submit feedback | JWT |
| `GET` | `/api/feedback/notifications` | Get notifications | JWT |
| `GET` | `/api/stats/overview` | Dashboard statistics | JWT |
| `GET` | `/api/rewards/:customer_id` | Get reward points | JWT |
| `GET` | `/api/audit` | Get audit log | JWT |
| `GET` | `/api/views/member-info` | MemberInfo view data | JWT |
| `GET` | `/api/views/top-performers` | TopPerformers view data | JWT |
| `GET` | `/api/summary/:customer_id` | Member summary (calls `GetMemberSummary`) | JWT |

---

## Default Credentials

From the seed data in `Gym_Workout_DBMS.sql`:

| Username | Password | Role |
|---|---|---|
| `admin1` | `admin@123` | Admin |
| `trainer_aj` | `trainer@123` | Trainer |
| `member_rahul` | `rahul@123` | Member |

> **Note:** These are plaintext passwords in the SQL seed. The backend hashes passwords with bcrypt on registration, so seed users need to be re-registered through the app or have their SQL passwords updated to bcrypt hashes.

---

## About `app.js`

The root-level `app.js` is a **standalone, single-file React application** (1787 lines) that was the initial prototype of the project. It includes its own UI components, Firebase initialization, mock data, and API calls — all in one file. It is **not used** by the `frontend/` Vite app and exists as a reference or for deployment on platforms like Google's Firebase Canvas.

The actual application is split across `backend/` and `frontend/`.

---

## License

This project is an academic/educational submission. No specific open-source license is applied.
