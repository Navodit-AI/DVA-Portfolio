"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import SkillsSection from "./SkillsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import LoadingScreen from "./LoadingScreen";
import { navSections } from "@/data/portfolioData";

const typingWords = ["Full-stack developer", "AI enthusiast"];

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("hero");
  const [loading, setLoading] = useState(true);
  const [typedText, setTypedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const currentWord = useMemo(() => typingWords[wordIndex], [wordIndex]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const sectionEls = navSections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { threshold: [0.3, 0.5, 0.7] },
    );

    sectionEls.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (charIndex <= currentWord.length) {
      const typingTimeout = window.setTimeout(() => {
        setTypedText(currentWord.slice(0, charIndex));
        setCharIndex((prev) => prev + 1);
      }, 85);
      return () => window.clearTimeout(typingTimeout);
    }

    const loopTimeout = window.setTimeout(() => {
      setCharIndex(0);
      setWordIndex((prev) => (prev + 1) % typingWords.length);
    }, 1200);

    return () => window.clearTimeout(loopTimeout);
  }, [charIndex, currentWord]);

  return (
    <>
      <LoadingScreen show={loading} />
      <div className="relative">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.14),transparent_35%),radial-gradient(circle_at_80%_15%,rgba(96,165,250,0.13),transparent_40%)]" />
        <Navbar sections={navSections} activeSection={activeSection} />
        <main className="h-screen snap-y snap-mandatory overflow-y-auto scroll-smooth">
          <HeroSection typedText={typedText} />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </>
  );
}
