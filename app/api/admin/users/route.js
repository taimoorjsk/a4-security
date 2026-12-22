import { NextResponse } from "next/server";

// VULNERABLE: trusts the proxy, but the proxy matcher does not cover /api
export async function GET() {
  return NextResponse.json([
    { id: 1, name: "Admin", email: "admin@example.com" },
    { id: 2, name: "Alice", email: "alice@example.com" },
  ]);
}
