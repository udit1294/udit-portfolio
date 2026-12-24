import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

function checkPublicAssetExists(publicUrlPath: string): boolean {
  const sanitized = publicUrlPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", sanitized);
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const hasAvatarVideo = checkPublicAssetExists(
    PORTFOLIO_CONFIG.media.avatarVideoPath,
  );
  const hasAvatarPoster = checkPublicAssetExists(
    PORTFOLIO_CONFIG.media.avatarPosterPath,
  );
  const hasPortrait = checkPublicAssetExists(
    PORTFOLIO_CONFIG.media.portraitPath,
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection
          hasAvatarVideo={hasAvatarVideo}
          hasAvatarPoster={hasAvatarPoster}
        />
        <AboutSection hasPortrait={hasPortrait} />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
