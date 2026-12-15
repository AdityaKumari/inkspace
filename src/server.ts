
import "dotenv/config";
import app from "./app.js";
import { prisma } from "./config/db.js";

const PORT = Number(process.env.PORT ?? 3000);

async function startServer() {
  try {
    // Connect to PostgreSQL through Prisma
    await prisma.$connect();

    console.log("PostgreSQL connected successfully!");

    // Start Express only after DB connection succeeds
    app.listen(PORT, () => {
      console.log(`InkSpace server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
