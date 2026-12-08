import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import checkEnv from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import instructorRoutes from "./routes/instructorRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";
import contestRoutes from "./routes/contestRoutes.js";
import assignmentRoutes from "./routes/assignmentRoutes.js";

dotenv.config();
checkEnv();
const app = express();

app.use(helmet());
if (process.env.NODE_ENV === "production") app.set("trust proxy", 1); // needed behind Render, Railway and similar hosts
const origins = (process.env.CLIENT_URL || "http://localhost:5173").split(",").map((o) => o.trim().replace(/\/$/, "")).filter(Boolean);
app.use(cors({ origin: origins }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/instructor", instructorRoutes);
app.use("/api/contests", contestRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api", publicRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server" });
});

// API_PORT is used on purpose: a generic PORT value in .env kept clashing with other programs on 5000
const PORT = process.env.API_PORT || (process.env.NODE_ENV === "production" ? process.env.PORT : null) || 5001;
connectDB().then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)));
