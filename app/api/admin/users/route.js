import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { readToken } from "../../../../lib/session";

// FIXED: the handler checks identity and role itself
export async function GET() {
  const session = readToken((await cookies()).get("session")?.value);
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json([
    { id: 1, name: "Admin" },
    { id: 2, name: "Alice" },
  ]);
}
