import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harsh Gupta — DevOps Engineer & AI Systems Builder",
  description:
    "Harsh Gupta is a DevOps Engineer building dependable cloud platforms, delivery automation, and agentic AI systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
