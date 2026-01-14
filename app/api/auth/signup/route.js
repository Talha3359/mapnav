import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { prisma, ensureDbInitialized } from "@/lib/db";
import { createSession, setSessionCookie } from "@/lib/auth";
import { signupSchema } from "@/lib/validators";

export async function POST(req) {
  await ensureDbInitialized();

  const body = await req.json().catch(() => ({}));
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { message: "Invalid input", fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { message: "Email is already registered", fieldErrors: { email: ["Email is already registered"] } },
      { status: 409 }
    );
  }

  const password_hash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, password_hash },
    select: { id: true },
  });

  const session = await createSession(user.id);
  setSessionCookie(session.id, session.expires_at);

  return NextResponse.json({ ok: true }, { status: 201 });
}
