// Stops the server early, with a clear message, when the setup is unsafe or incomplete
export default function checkEnv() {
  const missing = ["MONGO_URI", "JWT_SECRET"].filter((k) => !process.env[k]);
  if (missing.length) { console.error(`Missing environment variables: ${missing.join(", ")}`); process.exit(1); }
  if (process.env.NODE_ENV === "production") {
    const s = process.env.JWT_SECRET;
    if (s.length < 32 || s.startsWith("change_this")) { console.error("JWT_SECRET must be a long random value (32+ characters) in production"); process.exit(1); }
  }
}
