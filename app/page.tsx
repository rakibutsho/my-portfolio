import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import Hero from "@/components/Hero";
import MetricsStrip from "@/components/MetricsStrip";
import Projects from "@/components/Projects";
import SkillsMatrix from "@/components/SkillsMatrix";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface-canvas text-foreground selection:bg-indigo-500/30 selection:text-white flex flex-col font-sans">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Global Command Palette (⌘K / Ctrl+K) */}
      <CommandPalette />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* Above-The-Fold Hero Section */}
        <Hero />

        {/* Architectural Hairline Metrics Strip */}
        <MetricsStrip />

        {/* Flagship Bento Projects Section */}
        <Projects />

        {/* Technical Arsenal & Systems Matrix */}
        <SkillsMatrix />

        {/* Professional Career Trajectory */}
        <Experience />

        {/* Academics, Degrees & Community Leadership */}
        <Education />

        {/* Frictionless Contact & 1-Click Copy */}
        <Contact />
      </main>

      {/* Semantic Footer */}
      <Footer />
    </div>
  );
}
