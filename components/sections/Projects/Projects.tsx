"use client";

import { useState } from "react";
import Title from "@/components/ui/Title";
import ProjectsGrid, { Project } from "./ProjectsGrid";

import ProjectsFilter, { FilterType } from "./ProjectsFilter";

interface ProjectsProps {
  initialProjects: Project[];
}

const Projects = ({ initialProjects }: ProjectsProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All projects");

  const filteredProjects = initialProjects.filter(project => {
    if (activeFilter === "All projects") return true;
    return project.type === activeFilter;
  });

  return (
    <section id="projects" className="w-full pt-10 md:pt-12 pb-24 md:pb-32 flex flex-col items-center bg-primary-light">
      <div className="w-full max-w-[1400px] gutter">
        <Title as="h1" className="mb-6 md:mb-8">PROJECTS</Title>
        <ProjectsFilter activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

        <p className="sr-only" role="status" aria-live="polite">
          {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"} shown
        </p>

        {filteredProjects.length > 0 ? (
          <ProjectsGrid projects={filteredProjects} />
        ) : (
          <p className="text-secondary-dark text-base py-16 text-center">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default Projects;
