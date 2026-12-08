import crypto from "crypto";

// The raw token goes in the email link. Only its hash is stored in the database.
export const hashToken = (raw) => crypto.createHash("sha256").update(raw).digest("hex");
export function makeToken() {
  const raw = crypto.randomBytes(32).toString("hex");
  return { raw, hash: hashToken(raw) };
}
