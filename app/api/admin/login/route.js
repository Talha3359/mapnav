import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { prisma, ensureDbInitialized } from "@/lib/db";
import { adminLoginSchema } from "@/lib/validators";
import { createAdminSession, setAdminSessionCookie } from "@/lib/adminAuth";

export async function POST(req) {
  await ensureDbInitialized();

  const body = await req.json().catch(() => ({}));
  const parsed = adminLoginSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { message: "Invalid input", fieldErrors },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;
  const normalizedEmail = email.trim().toLowerCase();

  const admin = await prisma.admin.findUnique({ where: { email: normalizedEmail } });
  if (!admin) {
    return NextResponse.json(
      { message: "Invalid email or password" },
      { status: 401 }
    );
  }

  const ok = await bcrypt.compare(password, admin.password_hash);
  if (!ok) {
    return NextResponse.json(
      { message: "Invalid email or password" },
      { status: 401 }
    );
  }

  const session = await createAdminSession(admin.id);
  setAdminSessionCookie(session.id, session.expires_at);

  return NextResponse.json({ ok: true });
}
