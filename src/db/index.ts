import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql, { type Pool } from "mysql2/promise";
import * as schema from "./schema";

type AppDatabase = MySql2Database<typeof schema>;

const globalForDb = globalThis as unknown as {
  mysqlPool?: Pool;
  drizzleDb?: AppDatabase;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function getPool(): Pool {
  if (globalForDb.mysqlPool) {
    return globalForDb.mysqlPool;
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL belum diatur di environment. Periksa .env.local atau konfigurasi hosting.",
    );
  }

  const connectionLimit = Number(process.env.DB_CONNECTION_LIMIT ?? "5");

  const pool = mysql.createPool({
    uri: databaseUrl,
    connectionLimit: Number.isFinite(connectionLimit) ? connectionLimit : 5,
    waitForConnections: true,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10_000,
    // Drizzle membaca kolom TIMESTAMP sebagai UTC (+0000). Samakan sesi
    // MySQL ke UTC agar nilai defaultNow()/onUpdateNow() tidak bergeser;
    // konversi ke WIB dilakukan saat memformat tampilan (Asia/Jakarta).
    timezone: "Z",
  });

  pool.pool.on("connection", (connection) => {
    connection.query("SET time_zone = '+00:00'", (error) => {
      if (error) {
        console.error(
          "[db] Gagal menyetel time_zone sesi MySQL ke UTC:",
          error.message,
        );
        connection.destroy();
      }
    });
  });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.mysqlPool = pool;
  }

  return pool;
}

export function getDb(): AppDatabase {
  if (globalForDb.drizzleDb) {
    return globalForDb.drizzleDb;
  }

  const db = drizzle(getPool(), { schema, mode: "default" });
  if (process.env.NODE_ENV !== "production") {
    globalForDb.drizzleDb = db;
  }

  return db;
}

export async function closeDb(): Promise<void> {
  if (globalForDb.mysqlPool) {
    await globalForDb.mysqlPool.end();
    globalForDb.mysqlPool = undefined;
    globalForDb.drizzleDb = undefined;
  }
}
