export const metadata = { title: "CSC337 A4 Security Demo" };

// Render per request so Next.js can put the CSP nonce on its scripts.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
