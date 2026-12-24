
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import apiRoutes from "./routes/index.js";
import errorMiddleware from "./middlewares/error.middleware.js";

// Creates the Express application instance used to register middleware and routes.
const app = express();

// Allows the frontend origin to make credentialed cross-origin requests with cookies.
app.use(
  cors({
    origin: [process.env.CLIENT_URL || "http://localhost:5173",
    "http://10.43.1.51:5173"],
    credentials: true,
  })
);

// Parses incoming JSON request bodies into req.body for route handlers.
app.use(express.json());
// Parses incoming Cookie headers into req.cookies for authentication checks.
app.use(cookieParser());

// Responds with a simple welcome message to confirm the API root is reachable.
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to BotWise API",
  });
});

// Mounts all versioned/grouped backend API routes under the /api prefix.
app.use("/api", apiRoutes);

// Handles errors forwarded from routes and middleware (must remain registered last).
app.use(errorMiddleware);

export default app;
