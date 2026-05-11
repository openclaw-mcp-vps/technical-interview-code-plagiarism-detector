import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeGuard – Detect Interview Code Plagiarism",
  description: "Analyze coding interview submissions against GitHub, Stack Overflow, and LeetCode to detect potential plagiarism with confidence scores."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="59b234c1-2b53-416f-b740-c393d34a6c36"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
