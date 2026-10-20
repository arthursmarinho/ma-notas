import "dotenv/config";
import { defineConfig } from "prisma/config";

const migrationUrl = process.env["DIRECT_URL"];

// #region agent log
try {
  const migrationTarget = migrationUrl ? new URL(migrationUrl) : null;
  fetch("http://127.0.0.1:7262/ingest/6fb67c4e-15ef-4b7b-b900-fc14ca81d0e0", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "13d5b1",
    },
    body: JSON.stringify({
      sessionId: "13d5b1",
      runId: "post-fix",
      hypothesisId: "D",
      location: "prisma7.config.ts",
      message: "prisma cli datasource",
      data: migrationTarget
        ? {
            host: migrationTarget.hostname,
            port: migrationTarget.port,
            username: migrationTarget.username,
          }
        : { missing: true },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
} catch {
  /* ignore debug log failures */
}
// #endregion

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: migrationUrl,
  },
});
