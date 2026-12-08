import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User.js";
import { getSettings } from "../models/Setting.js";
import { makeToken, hashToken } from "../utils/token.js";
import { sendMail } from "../services/mailer.js";

const sign = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role, status: u.status });
const clientUrl = () => (process.env.CLIENT_URL || "http://localhost:5173").split(",")[0].trim().replace(/\/$/, "");
const needVerify = () => process.env.REQUIRE_EMAIL_VERIFICATION === "true";
const EMAIL = /^\S+@\S+\.\S+$/;
const bad = (res, message) => res.status(400).json({ message });

// A failed email must never break sign-up or reset, so errors are only logged
async function mail(message) {
  try { await sendMail(message); } catch (err) { console.error("Could not send email:", err.message); }
}
async function sendVerification(user) {
  const { raw, hash } = makeToken();
  user.verifyTokenHash = hash;
  await user.save();
  await mail({ to: user.email, subject: "Verify your CodeLab email", text: `Hi ${user.name},\n\nOpen this link to verify your email address:\n${clientUrl()}/verify-email?token=${raw}\n\nIf you did not create this account, you can ignore this email.` });
}

export async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return bad(res, errors.array()[0].msg);

    const { name, email, password, role } = req.body;
    const settings = await getSettings();
    if (role === "instructor" && !settings.allowInstructorApplications) return res.status(403).json({ message: "Instructor applications are closed right now" });
    if (role !== "instructor" && !settings.allowStudentRegistration) return res.status(403).json({ message: "New student registration is closed right now" });
    if (await User.findOne({ email })) return res.status(409).json({ message: "An account with this email already exists" });

    const isInstructor = role === "instructor";
    const user = await User.create({
      name, email, password,
      role: isInstructor ? "instructor" : "student",
      status: isInstructor ? "pending" : "active", // instructors wait for admin approval
      emailVerified: !needVerify(),
    });

    if (needVerify()) {
      await sendVerification(user);
      return res.status(201).json({ message: isInstructor
        ? "Check your email and verify your address. After that, an admin will approve your instructor account."
        : "Account created. Check your email and open the verification link before logging in." });
    }
    if (isInstructor) return res.status(201).json({ message: "Application received. An admin will approve your instructor account." });
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  } catch (err) { next(err); }
}

export async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return bad(res, errors.array()[0].msg);

    const user = await User.findOne({ email: req.body.email }).select("+password");
    if (!user || !(await user.matchPassword(req.body.password)))
      return res.status(401).json({ message: "Incorrect email or password" });
    if (user.emailVerified === false) return res.status(403).json({ message: "Please verify your email first. Check your inbox, or ask for a new link on the Verify email page." });
    if (user.status === "pending") return res.status(403).json({ message: "Your instructor account is waiting for admin approval" });
    if (user.status === "suspended") return res.status(403).json({ message: "This account has been suspended" });

    res.json({ token: sign(user), user: publicUser(user) });
  } catch (err) { next(err); }
}

export const me = (req, res) => res.json({ user: publicUser(req.user) });

/* ---------- email verification ---------- */
export async function verifyEmail(req, res, next) {
  try {
    const token = String(req.body.token || "");
    const user = token && (await User.findOne({ verifyTokenHash: hashToken(token) }).select("+verifyTokenHash"));
    if (!user) return bad(res, "This verification link is invalid or has already been used");
    user.emailVerified = true;
    user.verifyTokenHash = undefined;
    await user.save();
    res.json({ message: `Email verified. ${user.status === "pending" ? "Your instructor account still needs admin approval." : "You can log in now."}` });
  } catch (err) { next(err); }
}

export async function resendVerification(req, res, next) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!EMAIL.test(email)) return bad(res, "Enter a valid email");
    const user = await User.findOne({ email });
    if (user && user.emailVerified === false) await sendVerification(user);
    res.json({ message: "If this account needs verification, a new link has been sent." }); // same answer either way
  } catch (err) { next(err); }
}

/* ---------- forgot and reset password ---------- */
export async function forgotPassword(req, res, next) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!EMAIL.test(email)) return bad(res, "Enter a valid email");
    const user = await User.findOne({ email });
    if (user) {
      const { raw, hash } = makeToken();
      user.resetTokenHash = hash;
      user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000); // one hour
      await user.save();
      await mail({ to: user.email, subject: "Reset your CodeLab password", text: `Hi ${user.name},\n\nOpen this link to choose a new password. It works for one hour:\n${clientUrl()}/reset-password?token=${raw}\n\nIf you did not ask for this, you can ignore this email.` });
    }
    res.json({ message: "If an account exists for that email, a reset link has been sent." }); // never reveals which emails exist
  } catch (err) { next(err); }
}

export async function resetPassword(req, res, next) {
  try {
    const token = String(req.body.token || ""), password = String(req.body.password || "");
    if (password.length < 8) return bad(res, "Password must be at least 8 characters");
    const user = token && (await User.findOne({ resetTokenHash: hashToken(token), resetTokenExpires: { $gt: new Date() } }).select("+resetTokenHash +resetTokenExpires"));
    if (!user) return bad(res, "This reset link is invalid or has expired");
    user.password = password; // hashed automatically on save
    user.resetTokenHash = undefined;
    user.resetTokenExpires = undefined;
    await user.save();
    res.json({ message: "Password updated. You can log in now." });
  } catch (err) { next(err); }
}

/* ---------- profile and account settings ---------- */
export async function updateProfile(req, res, next) {
  try {
    const name = String(req.body.name || "").trim().slice(0, 80);
    if (name.length < 2) return bad(res, "Enter your full name");
    req.user.name = name; // role, email and status can never be changed from here
    await req.user.save();
    res.json({ user: publicUser(req.user) });
  } catch (err) { next(err); }
}

export async function changePassword(req, res, next) {
  try {
    const current = String(req.body.currentPassword || ""), next_ = String(req.body.newPassword || "");
    const user = await User.findById(req.user._id).select("+password");
    if (!(await user.matchPassword(current))) return bad(res, "Your current password is incorrect");
    if (next_.length < 8) return bad(res, "New password must be at least 8 characters");
    if (next_ === current) return bad(res, "Choose a password different from the current one");
    user.password = next_;
    await user.save();
    res.json({ message: "Password changed" });
  } catch (err) { next(err); }
}
