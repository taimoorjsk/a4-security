"use client";
import { useState } from "react";

export default function Login() {
  const [out, setOut] = useState("");

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setOut(res.status + " " + (await res.text()));
  }

  return (
    <section>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input name="username" placeholder="username" />{" "}
        <input name="password" type="password" placeholder="password" />{" "}
        <button>Log in</button>
      </form>
      <p>{out}</p>
    </section>
  );
}
