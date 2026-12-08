// Quick end-to-end check of a RUNNING backend: npm run test:smoke
// Optional: API_URL=https://your-backend.onrender.com/api npm run test:smoke
// It creates one throwaway student account (smoke_...@test.local). Remove it later from Admin > Users.
const base = process.env.API_URL || "http://localhost:5001/api";
let pass = 0, fail = 0;

async function call(method, path, { token, body } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty body */ }
  return { status: res.status, data };
}
function check(name, ok, detail = "") {
  ok ? pass++ : fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `   (${detail})`}`);
}

const email = `smoke_${Date.now()}@test.local`, password = "SmokeTest#123";
console.log(`Testing ${base}\n`);

try {
  console.log("-- Public pages");
  check("health check", (await call("GET", "/health")).status === 200);
  const q = await call("GET", "/questions");
  check("question list", q.status === 200 && Array.isArray(q.data?.questions), q.status);
  for (const p of ["/courses", "/contests", "/leaderboard", "/announcements", "/settings"]) {
    const r = await call("GET", p);
    check(`GET ${p}`, r.status === 200, r.status);
  }

  console.log("\n-- Protected routes refuse visitors");
  for (const p of ["/progress/me", "/admin/stats", "/instructor/dashboard", "/submissions/mine", "/assignments/mine", "/contests/manage/list"]) {
    const r = await call("GET", p);
    check(`${p} needs login`, r.status === 401, r.status);
  }

  console.log("\n-- Accounts");
  check("cannot register as admin", (await call("POST", "/auth/register", { body: { name: "Smoke", email: `x${email}`, password, role: "admin" } })).status === 400);
  const reg = await call("POST", "/auth/register", { body: { name: "Smoke Tester", email, password } });
  check("student registration", reg.status === 201, `${reg.status} ${reg.data?.message || ""}`);
  check("duplicate email is refused", (await call("POST", "/auth/register", { body: { name: "Smoke Tester", email, password } })).status === 409);
  check("wrong password is refused", (await call("POST", "/auth/login", { body: { email, password: "wrong-password" } })).status === 401);

  const login = await call("POST", "/auth/login", { body: { email, password } });
  const token = login.data?.token;
  if (!token) {
    console.log(`\nLogin did not return a token (${login.status}: ${login.data?.message}).`);
    console.log("If email verification is switched on, verify the account first and run this test again.");
  } else {
    check("login works", login.status === 200);
    const me = await call("GET", "/auth/me", { token });
    check("account has the student role", me.data?.user?.role === "student", JSON.stringify(me.data));

    console.log("\n-- Roles cannot be bypassed");
    for (const p of ["/admin/stats", "/admin/users", "/instructor/dashboard", "/contests/manage/list"]) {
      check(`student blocked from ${p}`, (await call("GET", p, { token })).status === 403);
    }
    await call("PUT", "/auth/profile", { token, body: { name: "Smoke Tester", role: "admin" } });
    check("role cannot be changed through the profile", (await call("GET", "/auth/me", { token })).data?.user?.role === "student");

    console.log("\n-- Student features");
    for (const p of ["/progress/me", "/courses/mine", "/assignments/mine", "/submissions/mine"]) {
      const r = await call("GET", p, { token });
      check(`GET ${p}`, r.status === 200, r.status);
    }
    const first = q.data?.questions?.[0];
    if (first) {
      const detail = await call("GET", `/questions/${first._id}`, { token });
      const text = JSON.stringify(detail.data);
      check("question page hides test cases", detail.status === 200 && !text.includes("expectedOutput") && !/"tests"/.test(text));
      check("empty code is refused", (await call("POST", "/submissions", { token, body: { questionId: first._id, language: "python", code: "" } })).status === 400);
      check("unknown language is refused", (await call("POST", "/submissions", { token, body: { questionId: first._id, language: "cobol", code: "x" } })).status === 400);
    } else console.log("SKIP  no questions found. Run: npm run seed:data");

    check("wrong current password is refused", (await call("PUT", "/auth/password", { token, body: { currentPassword: "nope", newPassword: "AnotherPass#1" } })).status === 400);
  }
} catch (err) {
  fail++;
  console.log(`\nCould not reach the backend at ${base}: ${err.cause?.code || err.message}\nIs it running? Try: npm run dev`);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
