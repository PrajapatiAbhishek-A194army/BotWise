
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import apiRoutes from "./routes/index.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Global middleware
app.use(express.json());
app.use(cookieParser());

// Welcome route
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to BotWise API",
  });
});

// API routes
app.use("/api", apiRoutes);

// Centralized error handling (must remain last)
app.use(errorMiddleware);

export default app;
