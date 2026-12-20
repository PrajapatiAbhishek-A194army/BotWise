
import { Router } from "express";
import prisma from "../config/prisma.js";

import authRoutes from "../modules/auth/auth.routes.js";
import companyRoutes from "../modules/company/company.routes.js";

const router = Router();

// Authentication routes
router.use("/auth", authRoutes);

// Company routes
router.use("/companies", companyRoutes);

// Health check
router.get("/health", async (req, res) => {
  try {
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
