"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";

const phrases = ["Full-stack developer", "AI enthusiast"];

type HeroSectionProps = {
  typedText: string;
};

export default function HeroSection({ typedText }: HeroSectionProps) {
  return (
    <SectionWrapper id="hero" className="flex items-center">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-7"
        >
          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
            Navodit Sharma
          </h1>
          <p className="h-8 text-lg text-slate-300 sm:text-xl">
            <span className="text-sky-400">{typedText}</span>
            <span className="ml-1 animate-pulse text-sky-400">|</span>
          </p>
          <p className="text-sm text-slate-400">
            {phrases[0]} | {phrases[1]}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
            >
              Contact
            </a>
          </div>
          <div className="flex gap-4">
            <a
              href="https://github.com/example"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-sky-400 hover:text-sky-300"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/example"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-sky-400 hover:text-sky-300"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto h-64 w-full max-w-xs rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-800/70 via-slate-900/80 to-sky-950/70 shadow-2xl shadow-sky-900/20"
        />
      </div>
    </SectionWrapper>
  );
}
