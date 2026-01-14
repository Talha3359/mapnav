import { NextResponse } from "next/server";

const AUTH_PAGES = new Set(["/login", "/signup"]);
const PROTECTED_PAGES = new Set(["/dashboard"]);

const ADMIN_LOGIN = "/admin/login";
const ADMIN_ROOT = "/admin";

function uint8ArrayToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  const base64 = btoa(binary);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

async function hmacSha256Base64Url(secret, value) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(value));
  return uint8ArrayToBase64Url(new Uint8Array(sig));
}

async function hasValidSignedCookie(req, cookieName) {
  const cookieValue = req.cookies.get(cookieName)?.value;
  if (!cookieValue) return false;

  const parts = cookieValue.split(".");
  if (parts.length !== 3) return false;

  const [sessionId, expiresMs, sig] = parts;
  if (!sessionId || !expiresMs || !sig) return false;

  const expiresAt = Number(expiresMs);
  if (!Number.isFinite(expiresAt)) return false;
  if (expiresAt <= Date.now()) return false;

  const secret = process.env.AUTH_SECRET || "dev-mapnav-secret";
  const payload = `${sessionId}.${expiresMs}`;
  const expected = await hmacSha256Base64Url(secret, payload);
  return constantTimeEqual(sig, expected);
}

async function hasValidUserSession(req) {
  return hasValidSignedCookie(req, "mapnav_session");
}

async function hasValidAdminSession(req) {
  return hasValidSignedCookie(req, "mapnav_admin_session");
}

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  const isAdminArea = pathname === ADMIN_ROOT || pathname.startsWith("/admin/");
  if (isAdminArea) {
    const adminAuthed = await hasValidAdminSession(req);

    if (pathname === ADMIN_LOGIN && adminAuthed) {
      const url = req.nextUrl.clone();
      url.pathname = ADMIN_ROOT;
      url.search = "";
      return NextResponse.redirect(url);
    }

    if (pathname !== ADMIN_LOGIN && !adminAuthed) {
      const url = req.nextUrl.clone();
      url.pathname = ADMIN_LOGIN;
      url.search = "";
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  }

  const isAuthPage = AUTH_PAGES.has(pathname);
  const isProtected = PROTECTED_PAGES.has(pathname);

  if (!isAuthPage && !isProtected) return NextResponse.next();

  const authed = await hasValidUserSession(req);

  if (isProtected && !authed) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && authed) {
    const url = req.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/signup", "/dashboard", "/admin", "/admin/:path*"],
};
