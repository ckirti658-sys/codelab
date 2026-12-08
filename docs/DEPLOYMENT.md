# Deploying CodeLab

The plan: **MongoDB Atlas** for the database, **Render** for the backend, **Netlify** (or Vercel) for the frontend. All three have free plans that are enough for a demo or a college project.

Do the steps in this order, because each one needs an address from the step before.

## 0. Before you start

- Put the project on GitHub (one repository holding both `backend` and `frontend`):
  ```bash
  git init
  git add .
  git commit -m "CodeLab"
  git branch -M main
  git remote add origin https://github.com/YOUR-NAME/codelab.git
  git push -u origin main
  ```
  The included `.gitignore` keeps `.env` and `node_modules` out. Never upload a `.env` file.
- Create a long random secret for logins and keep it for step 2:
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
  ```

## 1. Database: MongoDB Atlas

1. Create a free account and a free **M0** cluster at mongodb.com/atlas.
2. **Database Access**: add a database user with a password (use letters and numbers, no symbols, to avoid encoding problems).
3. **Network Access**: allow access from anywhere (`0.0.0.0/0`). Render's addresses change, so this is the simple choice. The database password keeps it protected.
4. **Connect > Drivers**: copy the connection string and add the database name `codelab`:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/codelab?retryWrites=true&w=majority`

## 2. Backend: Render

1. On render.com choose **New > Web Service** and connect your GitHub repository.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. **Environment variables:**

   | Name | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `MONGO_URI` | the Atlas string from step 1 |
   | `JWT_SECRET` | the long random secret from step 0 |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | your frontend address (add it after step 3, for now put `http://localhost:5173`) |
   | `JUDGE0_RAPIDAPI_KEY` | your Judge0 key (see "Code execution" below) |
   | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | your email provider (optional, see "Email") |
   | `REQUIRE_EMAIL_VERIFICATION` | `true` only if email is set up, otherwise `false` |

   `NODE_ENV=production` is what makes the server use the port Render gives it. The server refuses to start in production if `JWT_SECRET` is short.
4. Deploy. When it is live, open `https://YOUR-SERVICE.onrender.com/api/health`. You should see `{"status":"ok"}`.

On the free plan the service sleeps after a while, so the first visit after a pause takes up to a minute.

## 3. Frontend: Netlify

1. On netlify.com choose **Add new site > Import an existing project** and pick the repository.
2. Settings:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
3. **Environment variable:** `VITE_API_URL` = `https://YOUR-SERVICE.onrender.com/api`
4. Deploy. The file `frontend/public/_redirects` makes page links such as `/practice` work after a refresh.

For **Vercel** instead: set the root directory to `frontend`, add the same `VITE_API_URL`, and the included `vercel.json` handles page links.

## 4. Connect them and add data

1. Back in Render, set `CLIENT_URL` to your Netlify address (for example `https://codelab.netlify.app`, no slash at the end) and let it redeploy. Without this the browser blocks requests (a CORS error).
2. Add the first admin and sample data from your own computer, pointing at the Atlas database. In the `backend` folder (PowerShell):
   ```powershell
   $env:MONGO_URI="your Atlas connection string"
   npm run make:admin -- you@example.com A-Strong-Password "Your Name"
   npm run seed:data
   ```
   (On Mac or Linux: `MONGO_URI="..." npm run make:admin -- ...`.)
3. Open your Netlify address and log in as the admin.

## 5. Check that it works

Run the smoke test against the live backend:
```powershell
$env:API_URL="https://YOUR-SERVICE.onrender.com/api"
npm run test:smoke
```
It creates one test student (`smoke_...@test.local`); remove it from Admin > Users afterwards. Then try by hand: register a student, solve a question, open Contests, and check Admin > Reports.

## Code execution

The free public Judge0 server is shared and often busy. For a live site:
- **Easiest:** create a RapidAPI account, subscribe to the free plan of "Judge0 CE", and set `JUDGE0_RAPIDAPI_KEY`. Free plans have a daily limit, so check it on RapidAPI.
- **More control:** host Judge0 yourself on a server with Docker and set `JUDGE0_URL` to it.

## Email

Password reset and email verification need an SMTP account. Gmail works with an **App Password** (turn on 2-step verification, then create one): `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=your@gmail.com`, `SMTP_PASS=the app password`. Services such as Brevo, Mailgun and Resend also offer free SMTP.

## Security checklist before sharing the link

- [ ] `JWT_SECRET` is long and random, and is not the example value.
- [ ] The default admin password (`Admin@12345`) is not used. On a live site, create your own admin with `make:admin` and do not run `seed:admin`. If you did run it, set a strong password with `npm run make:admin -- admin@codelab.com YourNewStrongPassword`.
- [ ] `.env` files are not on GitHub.
- [ ] `CLIENT_URL` is only your real website address.
- [ ] Atlas has a strong database password.
- [ ] A Judge0 key or your own Judge0 server is set.
- [ ] You tested password reset with real email, if you turned email on.

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| Site loads but data does not, or the browser shows a CORS error | `CLIENT_URL` on Render is missing or wrong. Match the frontend address exactly, with no trailing slash. |
| "Cannot reach the server" | `VITE_API_URL` is wrong (it must end with `/api`), or the Render service is asleep. Open the health link and wait. After changing it on Netlify, redeploy the site. |
| Backend stops at start with "Missing environment variables" | Add `MONGO_URI` and `JWT_SECRET` on Render. |
| Backend stops with "JWT_SECRET must be a long random value" | Use a secret of 32 or more characters. |
| `MongoServerError: bad auth` | Wrong database user or password in `MONGO_URI`. |
| Page refresh shows "Page not found" | The redirect file was not deployed. Check `frontend/public/_redirects` (Netlify) or `vercel.json` (Vercel). |
| Run and Submit fail | Judge0 is busy or the key is missing or wrong. See "Code execution". |
| No emails arrive | SMTP settings are wrong. Check the Render logs for "Could not send email". |
