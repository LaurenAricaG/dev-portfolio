"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { Project } from "@/types/projects.type";
import Container from "../layout/Container";
import Title from "../Tittle";
import CardProject from "./CardProject";
import projectsData from "@/data/projects-data.json";
import { cn } from "@/utils/cn.utils";

type ProjectFilter = "Todos" | "FrontEnd" | "BackEnd" | "FullStack";

interface ProjectsSectionProps {
  showAll?: boolean;
  headingLevel?: "h1" | "h2";
}

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "Todos", label: "Todos" },
  { id: "FrontEnd", label: "FrontEnd" },
  { id: "BackEnd", label: "BackEnd" },
  { id: "FullStack", label: "Full Stack" },
];

const ProjectsSection = ({
  showAll = false,
  headingLevel = "h2",
}: ProjectsSectionProps) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Todos");
  const projects = projectsData.projects as Project[];

  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  return (
    <section
      id="projects"
      className={cn(
        "py-16 lg:py-24 border-b border-background/10 dark:border-foreground/10",
        showAll && "pt-10 lg:pt-14 border-b-0",
      )}
    >
      <Container>
        <Title
          label={showAll ? "Portafolio completo" : "01 / Portafolio"}
          title="Mis"
          subtitle="Proyectos"
          description="Aplicaciones web, APIs y plataformas diseñadas con foco en claridad y escalabilidad."
          level={headingLevel}
          rightSlot={
            <div
              className="flex flex-wrap lg:justify-end gap-2"
              role="toolbar"
              aria-label="Filtrar proyectos por tipo"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                const count =
                  filter.id === "Todos"
                    ? projects.length
                    : projects.filter((p) => p.type === filter.id).length;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "boton-interactivo px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer",
                      isActive
                        ? "bg-status text-white dark:text-[#0b140e] border-status font-semibold"
                        : "bg-white dark:bg-[#1d1d1d] text-background/80 dark:text-foreground/85 border-background/10 dark:border-foreground/10 hover:border-status/50",
                    )}
                  >
                    {filter.label}{" "}
                    <span className="font-mono text-[11px] opacity-75">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleProjects.map((project, index) => (
            <CardProject key={project.id} project={project} index={index} />
          ))}
        </div>

        {!showAll && projects.length > 4 && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/projects"
              className="boton-interactivo boton-secundario-taste inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-background/15 dark:border-foreground/15 bg-white dark:bg-[#1d1d1d] text-sm font-semibold text-background dark:text-foreground"
            >
              <span>Ver todos los proyectos ({projects.length})</span>
              <FiArrowUpRight className="w-4 h-4 text-status" />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
};

export default ProjectsSection;
