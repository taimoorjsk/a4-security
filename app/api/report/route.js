import { NextResponse } from "next/server";
import { allow } from "../../../lib/rateLimit";

export async function GET(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (!allow("report:" + ip, 10)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const apiKey = process.env.API_KEY; // server only, never sent to the client
  if (!apiKey) {
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }
  // A real app would call the third-party API here using apiKey
  return NextResponse.json({ message: "Report loaded by the server" });
}
