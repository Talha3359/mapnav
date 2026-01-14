import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma, ensureDbInitialized } from "./db";

const SESSION_COOKIE = "mapnav_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

function getSecret() {
  return process.env.AUTH_SECRET || "dev-mapnav-secret";
}

function sign(value) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(a, b) {
  if (!a || !b) return false;
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  if (aa.length !== bb.length) return false;
  return crypto.timingSafeEqual(aa, bb);
}

function createCookieValue(sessionId, expiresAt) {
  const expiresMs = String(new Date(expiresAt).getTime());
  const payload = `${sessionId}.${expiresMs}`;
  return `${sessionId}.${expiresMs}.${sign(payload)}`;
}

function readSessionFromCookie(cookieValue) {
  if (!cookieValue) return null;
  const parts = cookieValue.split(".");
  if (parts.length !== 3) return null;
  const [sessionId, expiresMs, sig] = parts;
  if (!sessionId || !expiresMs || !sig) return null;

  const payload = `${sessionId}.${expiresMs}`;
  if (!safeEqual(sig, sign(payload))) return null;

  const expiresAt = Number(expiresMs);
  if (!Number.isFinite(expiresAt)) return null;
  if (expiresAt <= Date.now()) return null;

  return { sessionId, expiresAt };
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}

export async function createSession(userId) {
  await ensureDbInitialized();

  const id = crypto.randomBytes(32).toString("base64url");
  const expires_at = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      id,
      user_id: userId,
      expires_at,
    },
  });

  return { id, expires_at };
}

export function setSessionCookie(sessionId, expiresAt) {
  cookies().set(SESSION_COOKIE, createCookieValue(sessionId, expiresAt), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie() {
  cookies().set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentUser() {
  await ensureDbInitialized();

  const cookieValue = cookies().get(SESSION_COOKIE)?.value;
  const parsed = readSessionFromCookie(cookieValue);
  if (!parsed) return null;

  const session = await prisma.session.findUnique({
    where: { id: parsed.sessionId },
    include: { user: true },
  });

  if (!session) return null;

  if (new Date(session.expires_at).getTime() <= Date.now()) {
    await prisma.session
      .delete({ where: { id: parsed.sessionId } })
      .catch(() => {});
    return null;
  }

  return session.user;
}

export async function destroyCurrentSession() {
  await ensureDbInitialized();

  const cookieValue = cookies().get(SESSION_COOKIE)?.value;
  const parsed = readSessionFromCookie(cookieValue);

  if (parsed?.sessionId) {
    await prisma.session
      .delete({ where: { id: parsed.sessionId } })
      .catch(() => {});
  }

  clearSessionCookie();
}
