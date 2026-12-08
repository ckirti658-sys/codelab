import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AuthShell } from "./Login.jsx";
import api, { errorMessage } from "../services/api.js";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError(""); setBusy(true);
    try { setMsg((await api.post("/auth/reset-password", { token, password })).data.message); }
    catch (err) { setError(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <AuthShell title="Choose a new password" footer={<Link className="text-forest font-semibold" to="/login">Go to log in</Link>}>
      {!token ? <p className="text-sm text-bad">This link is incomplete. Open the link from your email again, or <Link className="text-forest font-semibold" to="/forgot-password">ask for a new one</Link>.</p> : msg ? <p className="text-sm text-ok bg-ok/10 rounded-lg p-3">{msg}</p> : (
        <form className="space-y-4" onSubmit={submit}>
          {error && <p className="text-sm text-bad bg-bad/10 rounded-lg p-3">{error}</p>}
          <div><label className="text-sm font-medium">New password</label><input type="password" required minLength={8} className="input mt-1" value={password} onChange={(e) => setPassword(e.target.value)} /><p className="text-xs text-muted mt-1">At least 8 characters.</p></div>
          <button disabled={busy} className="btn btn-primary w-full">{busy ? "Saving..." : "Save new password"}</button>
        </form>
      )}
    </AuthShell>
  );
}
