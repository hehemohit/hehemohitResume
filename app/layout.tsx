import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohit Jangid · AI Systems Engineer & Full-Stack Developer",
  description:
    "Mohit Jangid — AI Systems Engineer & Full-Stack Developer from Mumbai. Agentic AI orchestration, distributed cloud systems, and offline P2P mesh networks.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full bg-[#0C0815] text-[#EDECF1] selection:bg-[#EDECF1] selection:text-[#0B0911] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
