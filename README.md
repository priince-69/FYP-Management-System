# FYP Management System

**Repository:** [github.com/priince-69/FYP-Management-System](https://github.com/priince-69/FYP-Management-System)

**Author:** Prince Kumar ([@priince-69](https://github.com/priince-69))

The **FYP Management System** is a full-stack web application for managing the Final Year Project (FYP) process in an academic institution. It provides separate workspaces for administrators, teachers/supervisors, and students to manage project proposals, supervisor assignments, project files, deadlines, feedback, and notifications.

---

## Quick Access for Reviewers

- **Source Code:** [github.com/priince-69/FYP-Management-System](https://github.com/priince-69/FYP-Management-System)
- **Live Application:** Not specified in the provided project files.
- **Demo Accounts:** Add reviewer/test credentials here after creating safe demo accounts. Do not publish real user passwords.

---

## Key Highlights

- **Role-Based Access:** Separate admin, teacher, and student experiences with protected routes and role-based API authorization.
- **Project Proposal Management:** Students can submit a project title and description and track the proposal status.
- **Supervisor Management:** Administrators can manage teachers and students and assign supervisors; students can request a supervisor and teachers can accept or reject requests.
- **Project File Handling:** Students can upload project documents and supporting files, while authorized teachers and students can access project files.
- **Deadline Management:** Administrators can create project deadlines to help students track important submission dates.
- **Feedback & Project Completion:** Supervisors can provide feedback and mark assigned projects as completed.
- **Notifications & Email Updates:** In-app notifications keep users informed; email messages are sent for supervisor request decisions when SMTP is configured.
- **Dashboards & Statistics:** Role-specific dashboards display project, student, teacher, request, and completion information.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, JavaScript, HTML5, CSS3 |
| **UI & Styling** | Tailwind CSS 4, Lucide React, React Toastify |
| **State Management** | Redux Toolkit, React Redux, Redux Persist |
| **Routing & API Calls** | React Router, Axios |
| **Backend** | Node.js, Express.js 5, REST API |
| **Database** | MongoDB, Mongoose |
| **Authentication & Security** | JSON Web Tokens (JWT), bcrypt, HTTP cookies, role-based authorization, CORS |
| **File Uploads** | Multer |
| **Email** | Nodemailer (SMTP configuration) |
| **Build Tool** | Vite |

---

## Core Features

### 1. Admin Module
- Create, update, and delete student accounts.
- Create, update, and delete teacher accounts.
- View registered users and submitted projects.
- Assign supervisors to students/projects.
- View dashboard statistics, including student, teacher, project, request, and completion counts.
- Create project deadlines and update project status.

### 2. Student Module
- Register and log in to the system.
- Submit a final-year project proposal.
- View project and supervisor information.
- Request a supervisor.
- Upload project documents after a supervisor has been assigned.
- View supervisor feedback.
- Track dashboard information, deadlines, and notifications.
- Download uploaded project files.

### 3. Teacher / Supervisor Module
- View dashboard statistics and pending supervisor requests.
- Accept or reject student supervisor requests.
- View assigned students and their project details.
- Access and download project files.
- Provide feedback on student projects.
- Mark projects as completed.

### 4. Authentication & Notifications
- Passwords are hashed using bcrypt.
- JWT-based authentication protects private API routes.
- Role-based middleware restricts access to admin, teacher, and student endpoints.
- Users can view notifications, mark them as read, mark all as read, and delete notifications.
- Email notifications for supervisor request decisions use the configured SMTP service.

### 5. Project File Uploads
- Supports common academic document formats, including PDF, DOC/DOCX, PPT/PPTX, ZIP/RAR, images, and selected text/web files.
- Upload middleware allows up to 10 files per upload, with a maximum file size of 10 MB per file.

---

## System Architecture

```text
┌────────────────────────────┐
│       React Frontend       │
│ React Router, Redux Toolkit│
│ Dashboards & Role-Based UI │
└──────────────┬─────────────┘
               │ HTTP / JSON
               │ Axios
               ▼
┌────────────────────────────┐
│      Node.js + Express     │
│       REST API Layer       │
│ Authentication & Roles    │
│ Controllers & Services    │
└──────────────┬─────────────┘
               │
       ┌───────┴────────┐
       ▼                ▼
┌───────────────┐  ┌────────────────┐
│ MongoDB       │  │ File Storage   │
│ Users         │  │ Project Uploads│
│ Projects      │  └────────────────┘
│ Deadlines     │
│ Notifications│
│ Supervisor   │
│ Requests      │
└───────────────┘
               │
               ▼
       ┌────────────────┐
       │ SMTP / Nodemailer│
       │ Email Updates   │
       └────────────────┘
```

---

## Project Structure

```text
FYP-MS/
├── client/
│   ├── src/
│   │   ├── components/       # Shared layout and modal components
│   │   ├── pages/
│   │   │   ├── admin/       # Admin dashboards and management pages
│   │   │   ├── auth/        # Login and password recovery pages
│   │   │   ├── student/     # Student project workflow pages
│   │   │   └── teacher/     # Supervisor workflow pages
│   │   ├── lib/             # Axios API configuration
│   │   └── store/           # Redux store and feature slices
│   └── package.json
│
└── server/
    ├── config/              # Database connection
    ├── controllers/         # Request handlers
    ├── middlewares/         # Authentication, uploads and errors
    ├── models/              # Mongoose data models
    ├── router/              # REST API routes
    ├── services/            # Business logic, email and file services
    ├── uploads/             # Uploaded project files
    ├── utils/               # Token and email template utilities
    ├── app.js
    ├── server.js
    └── package.json
```

---

## Local Setup & Installation

### Prerequisites
- Node.js and npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/priince-69/FYP-Management-System.git
cd FYP-Management-System
```

### 2. Configure the Backend

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and add your own configuration:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret
JWT_EXPIRE=7d
COOKIE_EXPIRE=7

SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USER=your_email_address
SMTP_PASSWORD=your_email_or_app_password
SMTP_SERVICE=your_smtp_service
```

Use valid values for your own environment. Keep `.env` private and never commit database credentials, JWT secrets, or email passwords to GitHub. SMTP settings are needed for email notifications; configure them with your email provider.

Start the backend:

```bash
npm run dev
```

The backend uses port `5000` by default unless another `PORT` is configured.

### 3. Configure the Frontend

Open a second terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal (typically `http://localhost:5173`).

### 4. Open the Application

Open the frontend URL shown by Vite in your browser. Create or use an account with the appropriate role to access the corresponding dashboard. Admin-only account creation and management features require an administrator account.

---

## API Route Groups

The backend API is organized under `/api/v1`:

| Route Group | Purpose |
| :--- | :--- |
| `/auth` | Registration, login, logout, profile, and password recovery |
| `/admin` | User management, project management, supervisor assignment, and admin statistics |
| `/student` | Student project proposals, supervisor requests, uploads, feedback, and dashboard data |
| `/teacher` | Supervisor requests, assigned students, feedback, file access, and teacher statistics |
| `/project` | Project file download |
| `/deadline` | Deadline creation |
| `/notification` | Notification retrieval and read/delete actions |

Private routes require authentication; many routes also enforce the relevant user role.

---

## Future Roadmap

- [ ] Add a dedicated meeting scheduling and tracking workflow for students and supervisors.
- [ ] Add project progress milestones and submission version history.
- [ ] Add downloadable project progress and evaluation reports.
- [ ] Add advanced search and filtering for projects, students, and deadlines.
- [ ] Improve automated testing and API documentation.
- [ ] Deploy the application and add a public reviewer demo environment.

---

## Connect with Me

- **GitHub:** [github.com/priince-69](https://github.com/priince-69)
- **Project Repository:** [FYP-Management-System](https://github.com/priince-69/FYP-Management-System)

---

*This README describes the features and technologies found in the submitted project source. Live-demo details and demo credentials should be added after deployment and creation of dedicated test accounts.*
