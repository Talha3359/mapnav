import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

let didInit = false;

export async function ensureDbInitialized() {
  if (didInit) return;

  await prisma.$executeRawUnsafe("PRAGMA foreign_keys = ON;");

  const adminEmail = (process.env.ADMIN_EMAIL || "admin@mapnav.com")
    .trim()
    .toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "@Abc123456";

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(
    "CREATE UNIQUE INDEX IF NOT EXISTS users_email_key ON users(email);"
  );

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      expires_at DATETIME NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await prisma.$executeRawUnsafe(
    "CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);"
  );

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(
    "CREATE UNIQUE INDEX IF NOT EXISTS admins_email_key ON admins(email);"
  );

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS admin_sessions (
      id TEXT PRIMARY KEY,
      admin_id INTEGER NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      expires_at DATETIME NOT NULL,
      FOREIGN KEY(admin_id) REFERENCES admins(id) ON DELETE CASCADE
    );
  `);

  await prisma.$executeRawUnsafe(
    "CREATE INDEX IF NOT EXISTS admin_sessions_admin_id_idx ON admin_sessions(admin_id);"
  );

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      stripe_session_id TEXT NOT NULL,
      user_id INTEGER,
      user_email TEXT,
      plan_id TEXT NOT NULL,
      mode TEXT NOT NULL,
      amount INTEGER,
      currency TEXT,
      status TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(
    "CREATE UNIQUE INDEX IF NOT EXISTS payments_stripe_session_id_key ON payments(stripe_session_id);"
  );
  await prisma.$executeRawUnsafe(
    "CREATE INDEX IF NOT EXISTS payments_user_id_idx ON payments(user_id);"
  );

  const existingAdmins = await prisma.$queryRawUnsafe(
    "SELECT id, email FROM admins WHERE lower(email) = lower(?) LIMIT 1",
    adminEmail
  );

  const existingAdmin = Array.isArray(existingAdmins)
    ? existingAdmins[0]
    : existingAdmins;

  const password_hash = await bcrypt.hash(adminPassword, 12);

  if (!existingAdmin?.id) {
    await prisma.admin.create({
      data: { email: adminEmail, password_hash },
      select: { id: true },
    });
  } else {
    await prisma.admin.update({
      where: { id: existingAdmin.id },
      data: { email: adminEmail, password_hash },
      select: { id: true },
    });
  }

  didInit = true;
}
