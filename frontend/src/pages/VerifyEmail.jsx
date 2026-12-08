import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AuthShell } from "./Login.jsx";
import api, { errorMessage } from "../services/api.js";

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [state, setState] = useState(token ? { status: "working" } : { status: "form" });
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!token) return;
    api.post("/auth/verify-email", { token })
      .then((r) => setState({ status: "ok", message: r.data.message }))
      .catch((e) => setState({ status: "error", message: errorMessage(e) }));
  }, [token]);

  const resend = async (e) => {
    e.preventDefault(); setNote("");
    try { setNote((await api.post("/auth/resend-verification", { email })).data.message); } catch (err) { setNote(errorMessage(err)); }
  };

  return (
    <AuthShell title="Verify your email" footer={<Link className="text-forest font-semibold" to="/login">Go to log in</Link>}>
      {state.status === "working" && <p className="text-sm text-muted">Checking your link...</p>}
      {state.status === "ok" && <p className="text-sm text-ok bg-ok/10 rounded-lg p-3">{state.message}</p>}
      {(state.status === "error" || state.status === "form") && (
        <form className="space-y-4" onSubmit={resend}>
          {state.status === "error" && <p className="text-sm text-bad bg-bad/10 rounded-lg p-3">{state.message}</p>}
          <p className="text-sm text-muted">Need a new verification link? Enter your email.</p>
          <input type="email" required className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          {note && <p className="text-sm text-muted">{note}</p>}
          <button className="btn btn-primary w-full">Send a new link</button>
        </form>
      )}
    </AuthShell>
  );
}
