import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhoAmAI — Daily AI Guessing Game",
  description:
    "An AI is pretending to be something new every day. Chat with it, ask questions, and figure out what it is. Fewer messages = higher score!",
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
