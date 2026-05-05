import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { DiscordSection } from "@/components/discord-section";
import { JoinSection } from "@/components/join-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <section id="discord">
        <DiscordSection />
      </section>
      <JoinSection />
      <Footer />
    </main>
  );
}
