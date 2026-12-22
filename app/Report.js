"use client";
import { useState } from "react";

export default function Report() {
  const [out, setOut] = useState("");

  // VULNERABLE: NEXT_PUBLIC_ variables are compiled into the browser bundle
  const apiKey = process.env.NEXT_PUBLIC_API_KEY;

  function load() {
    // Stands in for a direct call to a paid third-party API
    setOut("Called the API with key ending in " + String(apiKey).slice(-4));
  }

  return (
    <section>
      <h2>Report</h2>
      <button onClick={load}>Load report</button>
      <p>{out}</p>
    </section>
  );
}
