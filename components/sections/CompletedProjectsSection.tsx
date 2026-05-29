"use client";

import { completedProjects } from "@/lib/data";
import { ProjectCard } from "../projects/ProjectCard";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";
import { Reveal } from "../ui/Reveal";

export function CompletedProjectsSection() {
  return (
    <SectionShell id="completed" ambient="orange">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Completed Works"
          title="Delivered Infrastructure"
          subtitle="Proven HVS execution on completed highway packages — milestones that demonstrate our capacity to finish complex public works on schedule."
        />

        <Reveal>
          {completedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Reveal>
      </div>
    </SectionShell>
  );
}
