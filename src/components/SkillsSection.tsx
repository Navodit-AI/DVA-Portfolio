import SectionWrapper from "./SectionWrapper";
import { categorizedSkills } from "@/data/portfolioData";

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2">
        {categorizedSkills.map((category) => (
          <article
            key={category.title}
            className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5"
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-100">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
