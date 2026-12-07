import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User.js";
dotenv.config();

// Usage: npm run make:admin -- you@example.com [password] [full name]
// Run on your own computer with database access. Nobody can do this from the website.
const [rawEmail, password, ...nameParts] = process.argv.slice(2);
if (!rawEmail) { console.log("Usage: npm run make:admin -- you@example.com [password] [full name]"); process.exit(1); }
if (password && password.length < 8) { console.log("Password must be at least 8 characters"); process.exit(1); }

await mongoose.connect(process.env.MONGO_URI);
const email = rawEmail.toLowerCase();
const user = await User.findOne({ email });

if (user) {
  user.role = "admin"; user.status = "active";
  if (password) user.password = password; // hashed automatically on save
  await user.save();
  console.log(`${email} is now an admin${password ? " and the password was updated" : ""}`);
} else if (!password) {
  console.log("No account with this email. Add a password to create a new admin:\n  npm run make:admin -- you@example.com YourPassword123 \"Your Name\"");
} else {
  await User.create({ name: nameParts.join(" ") || "Admin", email, password, role: "admin" });
  console.log(`Admin account created: ${email}`);
}
await mongoose.disconnect();
