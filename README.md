# CodeLab

An online coding platform where students learn programming, practise problems in a browser editor, join contests and track progress. Instructors create courses and questions, and admins approve and manage everything.

**Roles:** Student, Instructor, Admin (role-based access control, enforced on the server).

## What is inside

| Area | Features |
|---|---|
| Students | Courses and lessons, practice problems with filters, online editor (Monaco), Run and Submit with automatic test cases, submission history, progress statistics, contests and leaderboards, assignments, profile |
| Instructors | Create courses, lessons, questions and test cases (including hidden ones), assignments with deadlines, contests, student performance, admin approval of content |
| Admins | Overview, approvals, user management, course and question management, submission monitoring, reports and analytics, announcements, feedback, website settings |
| Security | bcrypt password hashing, JWT login, role checks on every API call, input validation, rate limiting, helmet, email verification (optional), password reset by email |

**Stack:** React, Vite, Tailwind CSS, React Router, Axios, Monaco Editor | Node.js, Express, MongoDB with Mongoose, JWT, bcrypt, Nodemailer | Judge0 for isolated code execution.

## Folder structure

```
CodeLab/
  backend/
    config/        database and environment checks
    controllers/   request handling
    middleware/    login and role checks
    models/        MongoDB collections
    routes/        API routes
    services/      code execution (Judge0) and email
    scripts/       seed data, make admin, smoke test
    utils/
    server.js
  frontend/
    src/
      components/  shared pieces (navbar, picker, countdown)
      pages/       student, instructor/ and admin/ pages
      services/    API client
  docs/
    API.md         every endpoint
    DEPLOYMENT.md  putting it on the internet
```

## Run it on your computer

You need Node.js 18 or newer and MongoDB (installed locally, or a free MongoDB Atlas cluster).

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env        # on Windows PowerShell: Copy-Item .env.example .env
```
Open `.env` and set at least `MONGO_URI` and `JWT_SECRET`. Then:
```bash
npm run seed:admin          # creates the first admin from ADMIN_EMAIL and ADMIN_PASSWORD
npm run seed:data           # sample questions, courses and lessons (safe to run again)
npm run dev                 # http://localhost:5001
```

**2. Frontend** (second terminal)
```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

Open http://localhost:5173. The frontend talks to http://localhost:5001/api by default.

## Database

Collections: Users, Courses, Lessons, Questions, TestCases, Submissions, Assignments, Enrollments, Contests, ContestParticipants, Announcements, Notifications, Progress, Feedback, plus Settings (website options). Related documents use MongoDB references. Every number shown on dashboards and reports is calculated from these records.

## Useful commands (run inside `backend`)

| Command | What it does |
|---|---|
| `npm run dev` | start the server with auto-restart |
| `npm start` | start the server (used in production) |
| `npm run seed:admin` | create the first admin account |
| `npm run seed:data` | add sample questions and courses without touching existing data |
| `npm run make:admin -- email@example.com [password] ["Full name"]` | make an account an admin, or create one |
| `npm run test:smoke` | check a running backend: public pages, login, role protection, hidden tests |

Admin accounts can only be created with `make:admin` or `seed:admin`, never from the website.

## Code execution

Submitted code runs on [Judge0](https://github.com/judge0/judge0), never on this server. By default the free public Judge0 server is used, which is shared and can be slow or unavailable. For anything beyond testing, add a free RapidAPI key (`JUDGE0_RAPIDAPI_KEY`) or host your own Judge0 and set `JUDGE0_URL`.

## Email

Password reset and email verification send mail through SMTP (`SMTP_*` settings). With `SMTP_HOST` empty, the email is printed in the backend terminal, so everything can be tested without an email account. Set `REQUIRE_EMAIL_VERIFICATION=true` to make new accounts verify their email before logging in.

## More

- [API reference](docs/API.md)
- [Deploying to the internet](docs/DEPLOYMENT.md)
