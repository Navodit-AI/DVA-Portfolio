"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/80 shadow-lg shadow-slate-950/50"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/0 via-sky-500/0 to-sky-400/0 transition duration-300 group-hover:from-sky-500/10 group-hover:via-transparent group-hover:to-sky-300/10" />
      <div className="relative">
        <Image
          src={project.image}
          alt={project.title}
          width={800}
          height={500}
          className="h-44 w-full object-cover"
        />
        <div className="space-y-4 p-5">
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          <p className="line-clamp-2 text-sm text-slate-300">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex gap-3 pt-1">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
