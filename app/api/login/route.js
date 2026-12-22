import { NextResponse } from "next/server";
import { z } from "zod";
import { createToken, MAX_AGE } from "../../../lib/session";
import { allow } from "../../../lib/rateLimit";

const Body = z.strictObject({
  username: z.string().min(1).max(30),
  password: z.string().min(1).max(100),
});

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (!allow("login:" + ip)) {
    return NextResponse.json(
      { error: "Too many attempts" },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { username, password } = parsed.data;
  const users = new Map([
    ["admin", { password: process.env.ADMIN_PASSWORD, role: "admin" }],
    ["alice", { password: process.env.USER_PASSWORD, role: "user" }],
  ]);
  const user = users.get(username);
  if (!user || !user.password || user.password !== password) {
    return NextResponse.json({ error: "Wrong username or password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("session", createToken(username, user.role), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
  return res;
}
