import { Link, NavLink } from "react-router-dom";
import { getUser, logout } from "../services/api.js";

export default function Navbar() {
  const user = getUser();
  const role = user?.role;
  const pub = [["/courses", "Courses"], ["/practice", "Practice"], ["/contests", "Contests"], ["/leaderboard", "Leaderboard"]];
  const links =
    role === "student" ? [...pub, ["/dashboard", "Dashboard"], ["/assignments", "Assignments"], ["/submissions", "Submissions"], ["/my-courses", "My Courses"]]
    : role === "instructor" ? [["/instructor", "Dashboard"], ["/instructor/courses", "Courses"], ["/instructor/questions", "Questions"], ["/instructor/assignments", "Assignments"], ["/manage/contests", "Contests"], ["/instructor/performance", "Performance"]]
    : role === "admin" ? [...pub, ["/admin", "Admin"]]
    : [["/", "Home"], ...pub];
  return (
    <header className="bg-white border-b border-line sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-forest text-xl">
          <span className="w-8 h-8 rounded-lg bg-forest text-white grid place-items-center text-sm font-mono">{"</>"}</span>
          CodeLab
        </Link>
        <nav className="hidden md:flex gap-5 text-sm font-medium">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/" || to === "/instructor"} className={({ isActive }) => isActive ? "text-forest" : "text-muted hover:text-ink"}>{label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/profile" className="text-sm text-forest font-medium hidden sm:block hover:underline">{user.name}</Link>
              <button className="btn btn-ghost" onClick={() => { logout(); window.location.href = "/"; }}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Log in</Link>
              <Link to="/register" className="btn btn-primary">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
