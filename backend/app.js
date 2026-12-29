import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// 1. Security headers
app.use(helmet());

// 2. CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// 3. Parse incoming JSON
app.use(express.json({ limit: "10kb" }));

// 4. Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// 5. HTTP request logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// 6. API rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", limiter);

// 7. Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Tracker API is running",
  });
});

// 8. Authentication routes
app.use("/api/auth", authRoutes);

// 9. Task routes
app.use("/api/tasks", taskRoutes);

// 10. Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// 11. Centralized error handling
app.use(errorMiddleware);

export default app;
