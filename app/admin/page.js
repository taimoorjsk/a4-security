import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readToken } from "../../lib/session";

export default async function Admin() {
  const session = readToken((await cookies()).get("session")?.value);
  if (session?.role !== "admin") redirect("/");
  return <h1>Admin dashboard</h1>;
}
