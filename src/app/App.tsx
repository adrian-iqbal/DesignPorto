import { DynamicIslandNav } from "@/features/navbar";
import { HeroSection } from "@/features/hero";

import { WorkSection } from "@/features/work";
import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { FONTS } from "@/shared/constants/theme";

function Footer() {
  return (
    <footer
      style={{
        padding: "32px 24px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: FONTS.body,
          fontSize: "13px",
          color: "rgba(255,255,255,0.25)",
          margin: 0,
        }}
      >
        © 2026 IQBAL.DEV — Crafted with passion & pixels
      </p>
    </footer>
  );
}

export function App() {
  return (
    <div style={{ background: "#080808", minHeight: "100vh", color: "#fff" }}>
      <DynamicIslandNav />
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
