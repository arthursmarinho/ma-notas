import "dotenv/config";
import dns from "node:dns/promises";
import net from "node:net";
import pg from "pg";

const log = (hypothesisId, message, data) => {
  // #region agent log
  fetch("http://127.0.0.1:7262/ingest/6fb67c4e-15ef-4b7b-b900-fc14ca81d0e0", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "13d5b1",
    },
    body: JSON.stringify({
      sessionId: "13d5b1",
      runId: "pre-fix",
      hypothesisId,
      location: "scripts/debug-db-push.mjs",
      message,
      data,
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion
  console.log(JSON.stringify({ hypothesisId, message, data }));
};

const describe = (raw) => {
  const u = new URL(raw);
  return {
    username: u.username,
    host: u.hostname,
    port: u.port,
    database: u.pathname.replace(/^\//, ""),
    pgbouncer: u.searchParams.get("pgbouncer"),
  };
};

const lookup = async (host) => {
  try {
    const records = await dns.lookup(host, { all: true });
    return records.map((r) => ({ address: r.address, family: r.family }));
  } catch (error) {
    return [{ error: error.message }];
  }
};

const tcp = (host, port) =>
  new Promise((resolve) => {
    const start = Date.now();
    const socket = net.connect({ host, port: Number(port) });
    const finish = (result) => {
      socket.destroy();
      resolve({ ...result, ms: Date.now() - start });
    };
    socket.setTimeout(8000);
    socket.once("connect", () => finish({ ok: true }));
    socket.once("timeout", () => finish({ ok: false, error: "timeout" }));
    socket.once("error", (error) => finish({ ok: false, error: error.message }));
  });

const timedQuery = async (connectionString, sql) => {
  const client = new pg.Client({
    connectionString,
    connectionTimeoutMillis: 8000,
    statement_timeout: 8000,
  });
  const start = Date.now();
  try {
    await client.connect();
    const result = await client.query(sql);
    return { ok: true, ms: Date.now() - start, rows: result.rows };
  } catch (error) {
    return { ok: false, ms: Date.now() - start, error: error.message };
  } finally {
    try {
      await client.end();
    } catch {
      /* ignore */
    }
  }
};

const databaseUrl = process.env.DATABASE_URL;
const directUrl = process.env.DIRECT_URL;
const sessionUrl = databaseUrl
  ? databaseUrl.replace(":6543/", ":5432/").replace("?pgbouncer=true", "")
  : undefined;

log("A", "configured endpoints", {
  database: databaseUrl ? describe(databaseUrl) : null,
  direct: directUrl ? describe(directUrl) : null,
  session: sessionUrl ? describe(sessionUrl) : null,
  configDirectUrlSupported: false,
});

const sessionLock = async (url) => {
  const client = new pg.Client({
    connectionString: url,
    connectionTimeoutMillis: 8000,
  });
  const start = Date.now();
  try {
    await client.connect();
    await client.query("SET statement_timeout = 8000");
    await client.query("SELECT pg_advisory_lock(72707369)");
    await client.query("SELECT pg_advisory_unlock(72707369)");
    return { ok: true, ms: Date.now() - start };
  } catch (error) {
    return { ok: false, ms: Date.now() - start, error: error.message };
  } finally {
    try {
      await client.end();
    } catch {
      /* ignore */
    }
  }
};

if (sessionUrl) {
  const info = describe(sessionUrl);
  const result = await sessionLock(sessionUrl);
  log("D", "session-5432 lock-and-unlock", { ...info, ...result });
}
