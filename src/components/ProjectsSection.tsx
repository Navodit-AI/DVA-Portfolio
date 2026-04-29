import SectionWrapper from "./SectionWrapper";
import { projects } from "@/data/portfolioData";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
