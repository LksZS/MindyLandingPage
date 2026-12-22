import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mindly® — A clearer mind for a brighter you",
  description: "Capture your ideas, organize your thoughts, and stay focused in one beautiful space. Less chaos. More clarity.",
  applicationName: "Mindly",
  keywords: ["Mindly", "focus", "mindfulness", "ideas", "planning"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
