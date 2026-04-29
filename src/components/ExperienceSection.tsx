import SectionWrapper from "./SectionWrapper";
import { experiences } from "@/data/portfolioData";

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" title="Experience & Achievements">
      <div className="relative ml-2 border-l border-slate-700 pl-6">
        {experiences.map((experience) => (
          <article key={experience.role} className="relative mb-8 rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5">
            <span className="absolute -left-[2.02rem] top-6 h-3 w-3 rounded-full bg-sky-400" />
            <p className="text-xs text-slate-400">{experience.period}</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{experience.role}</h3>
            <p className="text-sm text-sky-300">{experience.org}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{experience.summary}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
