import { Router } from "express";
import { body } from "express-validator";
import rateLimit from "express-rate-limit";
import { register, login, me, verifyEmail, resendVerification, forgotPassword, resetPassword, updateProfile, changePassword } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 50, message: { message: "Too many attempts. Try again in a few minutes" } });

router.post("/register", limiter,
  body("name").trim().isLength({ min: 2 }).withMessage("Enter your full name"),
  body("email").isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  body("role").optional().isIn(["student", "instructor"]).withMessage("Invalid role"),
  register);

router.post("/login", limiter,
  body("email").isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("password").notEmpty().withMessage("Enter your password"),
  login);

router.get("/me", protect, me);
router.post("/forgot-password", limiter, forgotPassword);
router.post("/reset-password", limiter, resetPassword);
router.post("/verify-email", limiter, verifyEmail);
router.post("/resend-verification", limiter, resendVerification);
router.put("/profile", protect, updateProfile);
router.put("/password", protect, changePassword);
export default router;
