import { NextResponse } from "next/server";

export async function POST(request) {
  const { username, password } = await request.json();
  const users = { admin: process.env.ADMIN_PASSWORD, alice: process.env.USER_PASSWORD };

  // VULNERABLE: no rate limit, unsigned cookie, no flags
  if (!users[username] || users[username] !== password) {
    return NextResponse.json({ error: "Wrong username or password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set("session", username);
  return res;
}
