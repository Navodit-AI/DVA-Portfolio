"use client";

import { motion } from "framer-motion";
import { NavSection } from "@/types";

type NavbarProps = {
  sections: NavSection[];
  activeSection: string;
};

export default function Navbar({ sections, activeSection }: NavbarProps) {
  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-700/40 bg-slate-900/70 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12 lg:px-20">
        <button
          onClick={() => handleNavClick("hero")}
          className="text-sm font-semibold tracking-wide text-slate-100"
        >
          Navodit
        </button>
        <div className="hidden gap-2 sm:flex">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}
