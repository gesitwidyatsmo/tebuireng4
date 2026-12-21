import { NextResponse } from "next/server";
import { revokeCurrentAdminSession } from "@/lib/auth/session";

export async function POST() {
  try {
    await revokeCurrentAdminSession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[auth/logout]", error);
    return NextResponse.json({ ok: true });
  }
}
