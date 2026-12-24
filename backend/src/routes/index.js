
import { Router } from "express";
import prisma from "../config/prisma.js";

import authRoutes from "../modules/auth/auth.routes.js";
import companyRoutes from "../modules/company/company.routes.js";

import passwordResetRoutes from "../modules/password-reset/password-reset.routes.js";
// Creates the main Express router that groups all API feature routes.
const router = Router();

// Mounts authentication endpoints (login, current user, logout) under /api/auth.
router.use("/auth", authRoutes);

router.use("/auth", passwordResetRoutes);
// Mounts company endpoints (registration, etc.) under /api/companies.
router.use("/companies", companyRoutes);

// Checks whether both the API server and PostgreSQL database are reachable.
router.get("/health", async (req, res) => {
  try {
    // Executes a lightweight query to confirm PostgreSQL is responding.
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      success: true,
      message: "BotWise API is running",
      database: "Connected",
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    return res.status(500).json({
      success: false,
      message: "API is running, but database connection failed",
      database: "Disconnected",
    });
  }
});

export default router;
