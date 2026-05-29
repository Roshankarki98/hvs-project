"use client";

import { ongoingProjects } from "@/lib/data";
import { ProjectCard } from "../projects/ProjectCard";
import { StaggerContainer, StaggerItem } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";
import { SectionShell } from "../ui/SectionShell";

export function OngoingProjectsSection() {
  return (
    <SectionShell id="ongoing">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          badge="Ongoing Infrastructure"
          title="Projects in Active Execution"
          subtitle="HVS engineering and construction teams are on the ground delivering highway and corridor packages across Manipur — with full EPC responsibility."
        />

        <StaggerContainer className="grid gap-10 lg:grid-cols-2">
          {ongoingProjects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionShell>
  );
}
