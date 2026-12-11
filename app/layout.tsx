import type { Metadata } from "next";
import { Navigation } from "./components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Full-Stack Developer & AI Enthusiast",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F1F3F8] text-[#1E293B] antialiased min-h-screen selection:bg-[#4F46E5] selection:text-white">
        {/* Shared Navigation - sticky to reserve space in document flow */}
        <Navigation />

        {/* Subtle monochromatic ambient glows */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-white/3 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-white/2 blur-[150px]" />
        </div>

        <main className="relative z-10 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}