"use client";
import { useState } from "react";
import escapeRegExp from "lodash/escapeRegExp";

export default function CommentBox() {
  const [text, setText] = useState("");
  return (
    <section>
      <h2>Comment preview</h2>
      <textarea rows={3} cols={60} value={text} onChange={(e) => setText(e.target.value)} />
      {/* VULNERABLE: user input is parsed as HTML */}
      <div dangerouslySetInnerHTML={{ __html: text }} />
      <small>Regex-safe form: {escapeRegExp(text)}</small>
    </section>
  );
}
