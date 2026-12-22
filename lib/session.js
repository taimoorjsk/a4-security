import "server-only";
import crypto from "node:crypto";

export const MAX_AGE = 60 * 30; // 30 minutes

function sign(data) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET is missing or too short");
  return crypto.createHmac("sha256", secret).update(data).digest("base64url");
}

export function createToken(user, role) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const data = Buffer.from(JSON.stringify({ user, role, exp })).toString("base64url");
  return data + "." + sign(data);
}

export function readToken(token) {
  if (!token) return null;
  const [data, mac] = token.split(".");
  if (!data || !mac) return null;
  const expected = Buffer.from(sign(data));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;
  const session = JSON.parse(Buffer.from(data, "base64url").toString());
  return session.exp > Date.now() / 1000 ? session : null;
}
