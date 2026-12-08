import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errorMessage, saveSession } from "../services/api.js";

export function AuthShell({ title, children, footer }) {
  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="card p-7"><h1 className="text-2xl font-bold text-forest mb-5">{title}</h1>{children}</div>
      <p className="text-sm text-muted text-center mt-4">{footer}</p>
    </div>
  );
}

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      saveSession(data);
      const role = data.user.role;
      window.location.href = role === "admin" ? "/admin" : role === "instructor" ? "/instructor" : "/dashboard";
    } catch (err) { setError(errorMessage(err)); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Log in to CodeLab" footer={<>New here? <Link className="text-forest font-semibold" to="/register">Create an account</Link></>}>
      <form className="space-y-4" onSubmit={submit}>
        {error && <p className="text-sm text-bad bg-bad/10 rounded-lg p-3">{error}</p>}
        <div><label className="text-sm font-medium">Email</label>
          <input type="email" required className="input mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div><label className="text-sm font-medium">Password</label>
          <input type="password" required className="input mt-1" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        <p className="text-sm text-right"><Link className="text-forest font-semibold" to="/forgot-password">Forgot password?</Link></p>
        <button disabled={loading} className="btn btn-primary w-full">{loading ? "Logging in..." : "Log in"}</button>
      </form>
    </AuthShell>
  );
}
