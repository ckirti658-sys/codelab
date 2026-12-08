import { useState } from "react";
import api, { errorMessage, getUser, updateStoredUser } from "../services/api.js";

const roleLabel = { student: "Student", instructor: "Instructor", admin: "Administrator" };

export default function Profile() {
  const [user, setUser] = useState(getUser());
  const [name, setName] = useState(user?.name || "");
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [a, setA] = useState({ ok: "", err: "" });
  const [b, setB] = useState({ ok: "", err: "" });

  const saveName = async (e) => {
    e.preventDefault(); setA({ ok: "", err: "" });
    try { const { data } = await api.put("/auth/profile", { name }); setUser(data.user); updateStoredUser(data.user); setA({ ok: "Profile updated", err: "" }); }
    catch (err) { setA({ ok: "", err: errorMessage(err) }); }
  };
  const savePassword = async (e) => {
    e.preventDefault(); setB({ ok: "", err: "" });
    try { const { data } = await api.put("/auth/password", pw); setPw({ currentPassword: "", newPassword: "" }); setB({ ok: data.message, err: "" }); }
    catch (err) { setB({ ok: "", err: errorMessage(err) }); }
  };
  const note = (s) => (s.err ? <p className="text-bad bg-bad/10 rounded-lg p-3 text-sm">{s.err}</p> : s.ok ? <p className="text-ok bg-ok/10 rounded-lg p-3 text-sm">{s.ok}</p> : null);

  return (
    <div className="max-w-xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-3xl font-bold text-forest">Profile and settings</h1>

      <form onSubmit={saveName} className="card p-5 space-y-4">
        <h2 className="font-semibold">Your details</h2>
        {note(a)}
        <div><label className="text-sm font-medium">Full name</label><input required minLength={2} className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div><p className="font-medium">Email</p><p className="text-muted mt-1">{user?.email}</p></div>
          <div><p className="font-medium">Account type</p><p className="text-muted mt-1">{roleLabel[user?.role] || user?.role}</p></div>
        </div>
        <button className="btn btn-primary">Save name</button>
      </form>

      <form onSubmit={savePassword} className="card p-5 space-y-4">
        <h2 className="font-semibold">Change password</h2>
        {note(b)}
        <div><label className="text-sm font-medium">Current password</label><input type="password" required className="input mt-1" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></div>
        <div><label className="text-sm font-medium">New password</label><input type="password" required minLength={8} className="input mt-1" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /><p className="text-xs text-muted mt-1">At least 8 characters.</p></div>
        <button className="btn btn-primary">Change password</button>
      </form>
    </div>
  );
}
