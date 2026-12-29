import fs from "node:fs";
import path from "node:path";
import { PortfolioClientShell } from "@/components/PortfolioClientShell";

export const dynamic = "force-dynamic";

function detectPublicAsset(candidates: string[]): string | null {
  const publicDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(publicDir)) return null;

  for (const filename of candidates) {
    const fullPath = path.join(publicDir, filename);
    if (fs.existsSync(fullPath)) {
      return encodeURI(`/${filename}`);
    }
  }
  return null;
}

export default function HomePage() {
  const profileImage = detectPublicAsset([
    "anant-profile.jpg",
    "anant-profile.jpeg",
    "anant-profile.png",
    "anant-profile.webp",
    "anant image.jpeg",
    "anant image.jpg",
    "profile.jpg",
    "profile.jpeg",
    "profile.png",
    "profile.webp",
  ]);

  const resumeUrl =
    detectPublicAsset(["resume.pdf", "Anant_Raj_Malik_Resume.pdf"]) ??
    "/Anant_Raj_Malik_Resume.pdf";

  return <PortfolioClientShell profileImage={profileImage} resumeUrl={resumeUrl} />;
}
