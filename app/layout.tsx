import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CopyrightScan – Scan Content for Copyright Violations",
  description: "Checks blog posts, marketing copy, and images against copyright databases to identify potential violations before publishing."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e6697e00-d5fb-42dc-95e9-525b0d51a57e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
