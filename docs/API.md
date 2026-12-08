# CodeLab API

All endpoints return JSON. Send the login token as `Authorization: Bearer <token>`.
Errors look like `{ "message": "What went wrong" }` with a matching HTTP status (400 bad input, 401 not logged in, 403 not allowed, 404 not found, 409 already exists, 429 too many requests).

`GET /api/health` returns `{ "status": "ok" }` and is used to check that the server is up.


## Accounts

| Method | Path | Who can use it |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Logged in |
| POST | `/api/auth/forgot-password` | Public |
| POST | `/api/auth/reset-password` | Public |
| POST | `/api/auth/verify-email` | Public |
| POST | `/api/auth/resend-verification` | Public |
| PUT | `/api/auth/profile` | Logged in |
| PUT | `/api/auth/password` | Logged in |

## Questions

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/questions/topics` | Public (login optional) |
| GET | `/api/questions` | Public (login optional) |
| GET | `/api/questions/:id` | Public (login optional) |
| POST | `/api/questions/:id/save` | Logged in |

## Courses and lessons

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/courses` | Public |
| GET | `/api/courses/mine` | Student |
| GET | `/api/courses/:id` | Public (login optional) |
| POST | `/api/courses/:id/enroll` | Student |
| POST | `/api/courses/:id/lessons/:lessonId/complete` | Student |

## Admin

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/admin/stats` | Admin |
| GET | `/api/admin/users` | Admin |
| PATCH | `/api/admin/users/:id/status` | Admin |
| GET | `/api/admin/pending` | Admin |
| GET | `/api/admin/courses/:id` | Admin |
| GET | `/api/admin/questions/:id` | Admin |
| PATCH | `/api/admin/courses/:id/decision` | Admin |
| PATCH | `/api/admin/questions/:id/decision` | Admin |
| POST | `/api/admin/users` | Admin |
| PUT | `/api/admin/users/:id` | Admin |
| DELETE | `/api/admin/users/:id` | Admin |
| GET | `/api/admin/courses` | Admin |
| PATCH | `/api/admin/courses/:id/status` | Admin |
| DELETE | `/api/admin/courses/:id` | Admin |
| GET | `/api/admin/questions` | Admin |
| PATCH | `/api/admin/questions/:id/status` | Admin |
| DELETE | `/api/admin/questions/:id` | Admin |
| GET | `/api/admin/submissions` | Admin |
| GET | `/api/admin/submissions/:id` | Admin |
| GET | `/api/admin/reports` | Admin |
| GET | `/api/admin/announcements` | Admin |
| POST | `/api/admin/announcements` | Admin |
| DELETE | `/api/admin/announcements/:id` | Admin |
| GET | `/api/admin/feedback` | Admin |
| PATCH | `/api/admin/feedback/:id/status` | Admin |
| DELETE | `/api/admin/feedback/:id` | Admin |
| GET | `/api/admin/assignments` | Admin |
| DELETE | `/api/admin/assignments/:id` | Admin |
| GET | `/api/admin/settings` | Admin |
| PUT | `/api/admin/settings` | Admin |

## Code execution and submissions

| Method | Path | Who can use it |
|---|---|---|
| POST | `/api/submissions/run` | Logged in |
| POST | `/api/submissions` | Logged in |
| GET | `/api/submissions/mine` | Logged in |
| GET | `/api/submissions/:id` | Logged in |

## Student progress

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/progress/me` | Logged in |

## Instructor

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/instructor/dashboard` | Instructor |
| GET | `/api/instructor/performance` | Instructor |
| GET | `/api/instructor/courses` | Instructor |
| POST | `/api/instructor/courses` | Instructor |
| GET | `/api/instructor/courses/:id` | Instructor |
| PUT | `/api/instructor/courses/:id` | Instructor |
| DELETE | `/api/instructor/courses/:id` | Instructor |
| POST | `/api/instructor/courses/:id/submit` | Instructor |
| POST | `/api/instructor/courses/:id/lessons` | Instructor |
| PUT | `/api/instructor/courses/:id/lessons/:lessonId` | Instructor |
| DELETE | `/api/instructor/courses/:id/lessons/:lessonId` | Instructor |
| GET | `/api/instructor/questions` | Instructor |
| POST | `/api/instructor/questions` | Instructor |
| GET | `/api/instructor/questions/:id` | Instructor |
| PUT | `/api/instructor/questions/:id` | Instructor |
| DELETE | `/api/instructor/questions/:id` | Instructor |
| POST | `/api/instructor/questions/:id/submit` | Instructor |
| GET | `/api/instructor/assignments` | Instructor |
| POST | `/api/instructor/assignments` | Instructor |
| GET | `/api/instructor/assignments/:id` | Instructor |
| PUT | `/api/instructor/assignments/:id` | Instructor |
| DELETE | `/api/instructor/assignments/:id` | Instructor |
| GET | `/api/instructor/assignments/:id/progress` | Instructor |

## Contests

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/contests` | Public (login optional) |
| GET | `/api/contests/mine` | Logged in |
| GET | `/api/contests/manage/list` | Instructor or admin |
| GET | `/api/contests/manage/question-pool` | Instructor or admin |
| POST | `/api/contests/manage` | Instructor or admin |
| GET | `/api/contests/manage/:id` | Instructor or admin |
| PUT | `/api/contests/manage/:id` | Instructor or admin |
| DELETE | `/api/contests/manage/:id` | Instructor or admin |
| GET | `/api/contests/:id` | Public (login optional) |
| POST | `/api/contests/:id/register` | Student |
| GET | `/api/contests/:id/leaderboard` | Public (login optional) |

## Assignments (student)

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/assignments/mine` | Student |

## Public

| Method | Path | Who can use it |
|---|---|---|
| GET | `/api/announcements` | Public |
| GET | `/api/settings` | Public |
| GET | `/api/leaderboard` | Public |
| POST | `/api/feedback` | Public |

## Notes

- **Roles** are stored in the database. The server reads the role from the saved account on every request, so changing data in the browser or the request body never changes a role.
- **Hidden test cases** are never returned by any student or public endpoint.
- **Contest submissions** are sent to `POST /api/submissions` with an extra `contestId`. They are accepted only while the contest is running and only from registered students.
- **Rate limits:** login, register and password endpoints allow 50 requests per 15 minutes per address, Run and Submit allow 30 per minute, and the contact form allows 5 per 15 minutes.
- **Supported languages** for code execution: `c`, `cpp`, `java`, `python`, `javascript`, `csharp`.
