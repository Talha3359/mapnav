import { NextResponse } from "next/server";
import { destroyCurrentSession } from "@/lib/auth";

export async function POST(req) {
  await destroyCurrentSession();
  return NextResponse.redirect(new URL("/login", req.url), 303);
}
