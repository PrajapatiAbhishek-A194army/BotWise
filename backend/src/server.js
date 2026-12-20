
import "dotenv/config";

import app from "./app.js";
import prisma from "./config/prisma.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to PostgreSQL
    await prisma.$connect();

    console.log("PostgreSQL connected successfully");

    // Start HTTP server
    app.listen(PORT, () => {
      console.log(`BotWise API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start BotWise API:", error);

    await prisma.$disconnect();

    process.exit(1);
  }
};

startServer();
