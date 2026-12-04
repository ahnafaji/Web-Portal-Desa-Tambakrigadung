import app from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";

// Warm up Prisma connection pool on boot to avoid cold-start delay on first login
prisma.$connect().catch((err) => {
  // eslint-disable-next-line no-console
  console.warn("⚠️ Initial Prisma warm-up warning:", err.message);
});

if (!process.env.VERCEL && env.NODE_ENV !== "production") {
  const server = app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`🚀 Server Backend Desa Tambakrigadung aktif pada port ${env.PORT} [${env.NODE_ENV}]`);
  });

  // Prevent keep-alive race conditions behind reverse proxies / browsers
  server.keepAliveTimeout = 65000;
  server.headersTimeout = 66000;

  const shutdown = () => {
    // eslint-disable-next-line no-console
    console.log("Shutting down backend server gracefully...");
    server.close(async () => {
      await prisma.$disconnect().catch(() => {});
      // eslint-disable-next-line no-console
      console.log("Server closed.");
      process.exit(0);
    });
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

export default app;
