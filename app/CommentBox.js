"use client";
import { useState } from "react";
import sanitizeHtml from "sanitize-html";
import escapeRegExp from "lodash/escapeRegExp";

const options = {
  allowedTags: ["b", "i", "em", "strong", "a"],
  allowedAttributes: { a: ["href"] },
  allowedSchemes: ["https", "mailto"],
  disallowedTagsMode: "escape", // show blocked tags as plain text
};

export default function CommentBox() {
  const [text, setText] = useState("");
  return (
    <section>
      <h2>Comment preview</h2>
      <textarea rows={3} cols={60} value={text} onChange={(e) => setText(e.target.value)} />
      {/* FIXED: only an allow-list of tags and URL schemes survives */}
      <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(text, options) }} />
      <small>Regex-safe form: {escapeRegExp(text)}</small>
    </section>
  );
}
