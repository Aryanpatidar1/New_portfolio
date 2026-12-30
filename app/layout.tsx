import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Patidar | Full Stack Developer",
  description:
    "Aryan Patidar's portfolio — B.Tech CSE student at Lovely Professional University & Full Stack Developer specializing in React.js, TypeScript, Node.js, Express.js, Socket.io, MongoDB, PostgreSQL, and MySQL.",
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
