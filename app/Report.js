"use client";
import { useState } from "react";

export default function Report() {
  const [out, setOut] = useState("");

  // FIXED: the browser calls our server, which holds the key
  async function load() {
    const res = await fetch("/api/report");
    const data = await res.json();
    setOut(data.message || data.error);
  }

  return (
    <section>
      <h2>Report</h2>
      <button onClick={load}>Load report</button>
      <p>{out}</p>
    </section>
  );
}
