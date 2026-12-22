import { NextResponse } from "next/server";

// VULNERABLE: stores whatever the client sends (mass assignment)
export async function POST(request) {
  const body = await request.json();
  const saved = { id: Date.now(), role: "user", ...body };
  return NextResponse.json(saved, { status: 201 });
}
