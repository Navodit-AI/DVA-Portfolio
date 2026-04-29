import SectionWrapper from "./SectionWrapper";
import { skillBadges } from "@/data/portfolioData";

export default function AboutSection() {
  return (
    <SectionWrapper id="about" title="About Me">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="leading-relaxed text-slate-300">
            I build modern, performant web experiences with a strong focus on clean architecture and
            delightful UX. I enjoy shipping end-to-end products, mentoring teams, and exploring AI
            features that create real user impact.
          </p>
          <div className="flex flex-wrap gap-3">
            {skillBadges.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-600 bg-slate-800/70 px-3 py-1 text-xs text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-700/50 bg-slate-800/50 p-8 shadow-xl shadow-sky-950/20">
          <div className="space-y-3">
            <div className="h-3 rounded-full bg-slate-700/80" />
            <div className="h-3 w-4/5 rounded-full bg-slate-700/70" />
            <div className="h-3 w-2/3 rounded-full bg-slate-700/60" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-300">
              Product Mindset
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-300">
              Team Leadership
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-300">
              AI Prototyping
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm text-slate-300">
              Scalable Systems
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
