import { NextResponse } from "next/server";
import { z } from "zod";

// strictObject rejects unknown fields such as "role"
const Feedback = z.strictObject({
  name: z.string().min(1).max(50),
  message: z.string().min(1).max(500),
});

export async function POST(request) {
  const parsed = Feedback.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const saved = { id: Date.now(), role: "user", ...parsed.data };
  return NextResponse.json(saved, { status: 201 });
}
