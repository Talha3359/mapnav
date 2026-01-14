import { NextResponse } from "next/server";
import { destroyCurrentAdminSession } from "@/lib/adminAuth";

export async function POST(req) {
  await destroyCurrentAdminSession();
  return NextResponse.redirect(new URL("/admin/login", req.url), 303);
}
