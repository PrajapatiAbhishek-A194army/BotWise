
import "dotenv/config";

import app from "./app.js";
import prisma from "./config/prisma.js";

// Stores the port the backend server listens on, defaulting to 5000 if unset.
const PORT = process.env.PORT || 5000;

// Connects to PostgreSQL first and starts the Express HTTP server.
const startServer = async () => {
  try {
    // Opens the database connection before accepting incoming requests.
    await prisma.$connect();

    console.log("PostgreSQL connected successfully");

    // Starts listening for incoming HTTP requests on the configured port.
    app.listen(PORT, () => {
      console.log(`BotWise API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start BotWise API:", error);

    // Closes any partial database connection before exiting on startup failure.
    await prisma.$disconnect();

    process.exit(1);
  }
};

// Launches the backend startup sequence.
startServer();
