import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { findOrCreateUser } from "@/app/lib/user";

export async function POST() {
  const session = await auth();

  if (!session?.user?.email || !session?.user?.name) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await findOrCreateUser(session.user.email, session.user.name);
  return NextResponse.json({ user });
}