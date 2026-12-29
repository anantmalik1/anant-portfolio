import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Anant Raj Malik | AI-ML Engineer & Hybrid RAG Architect",
  description:
    "Interactive 3D AI/ML Engineering Portfolio of Anant Raj Malik — Hybrid RAG platforms, Multi-Agent Systems, YOLOv11 Computer Vision, and Scalable FastAPI Backends.",
  keywords: [
    "Anant Raj Malik",
    "AI-ML Engineer",
    "Python Developer",
    "Hybrid RAG",
    "LangGraph",
    "FastAPI",
    "YOLOv11",
    "Three.js Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05060A] text-slate-50 antialiased selection:bg-[#00F0FF]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
