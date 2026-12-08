import { useState } from "react";
import { Link } from "react-router-dom";
import { AuthShell } from "./Login.jsx";
import api, { errorMessage } from "../services/api.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError(""); setMsg(""); setBusy(true);
    try { setMsg((await api.post("/auth/forgot-password", { email })).data.message); }
    catch (err) { setError(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <AuthShell title="Forgot your password?" footer={<Link className="text-forest font-semibold" to="/login">Back to log in</Link>}>
      <form className="space-y-4" onSubmit={submit}>
        <p className="text-sm text-muted">Enter your account email and we will send you a link to choose a new password.</p>
        {error && <p className="text-sm text-bad bg-bad/10 rounded-lg p-3">{error}</p>}
        {msg && <p className="text-sm text-ok bg-ok/10 rounded-lg p-3">{msg}</p>}
        <div><label className="text-sm font-medium">Email</label><input type="email" required className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <button disabled={busy} className="btn btn-primary w-full">{busy ? "Sending..." : "Send reset link"}</button>
      </form>
    </AuthShell>
  );
}
