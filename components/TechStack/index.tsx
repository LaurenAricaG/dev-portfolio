"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TechCard from "./TechCard";
import { technologies } from "@/config/stack.config";
import useThemeStore from "@/store/useTheme";
import Container from "../layout/Container";
import Title from "../Tittle";
import { cn } from "@/utils/cn.utils";

const allTech = [...technologies, ...technologies, ...technologies];

interface StackGroup {
  id: string;
  label: string;
  subtitle: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  categories: string[];
}

const STACK_GROUPS: StackGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    subtitle: "UI & Arquitectura",
    title: "Interfaces Reactivas & Diseño Modular",
    description:
      "Componentes reutilizables, accesibilidad, SEO técnico y estilos escalables para experiencias claras y rápidas.",
    metricValue: "SSR · SPA",
    metricLabel: "Next.js & React",
    categories: ["Frontend"],
  },
  {
    id: "languages",
    label: "Lenguajes",
    subtitle: "Core & Tipado",
    title: "Lenguajes Políglotas & Tipado Fuerte",
    description:
      "Dominio en ecosistemas JavaScript/TypeScript, PHP y Python para construir lógica limpia en cliente y servidor.",
    metricValue: "Type-Safe",
    metricLabel: "Multi-paradigma",
    categories: ["Language"],
  },
  {
    id: "backend",
    label: "Backend",
    subtitle: "APIs & Servicios",
    title: "Servicios Web & APIs REST",
    description:
      "Diseño de endpoints, validaciones de negocio y arquitectura modular orientada a mantenimiento a largo plazo.",
    metricValue: "REST API",
    metricLabel: "Node.js & Laravel",
    categories: ["Backend"],
  },
  {
    id: "database",
    label: "Bases de Datos",
    subtitle: "Persistencia SQL",
    title: "Modelado Relacional & Consultas",
    description:
      "Esquemas normalizados, consultas optimizadas y reportería sobre motores relacionales empresariales.",
    metricValue: "SQL",
    metricLabel: "PostgreSQL · MySQL",
    categories: ["Database"],
  },
  {
    id: "tools",
    label: "ORM & Tools",
    subtitle: "Flujo & Control",
    title: "Productividad & Control de Versiones",
    description:
      "Mapeo objeto-relacional seguro y flujos colaborativos con Git para entregas ordenadas y trazables.",
    metricValue: "Git Flow",
    metricLabel: "TypeORM · Prisma · Git",
    categories: ["ORM", "Tools"],
  },
];

export default function TechStack() {
  const [activeGroup, setActiveGroup] = useState<string>("todas");
  const theme = useThemeStore((state) => state.theme);

  const visibleGroups =
    activeGroup === "todas"
      ? STACK_GROUPS
      : STACK_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <section
      id="stack"
      className="py-16 lg:py-24 overflow-hidden bg-foreground dark:bg-background border-b border-background/10 dark:border-foreground/10"
    >
      <Container>
        <Title
          label="03 / Tecnologías"
          title="Stack"
          subtitle="Tecnológico"
          description="Herramientas y ecosistemas que utilizo para construir software claro y mantenible."
          rightSlot={
            <div
              className="flex flex-wrap lg:justify-end gap-2"
              role="toolbar"
              aria-label="Filtrar tecnologías por categoría"
            >
              <button
                type="button"
                onClick={() => setActiveGroup("todas")}
                aria-pressed={activeGroup === "todas"}
                className={cn(
                  "boton-interactivo px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer",
                  activeGroup === "todas"
                    ? "bg-status text-white dark:text-[#0b140e] border-status font-semibold"
                    : "bg-white dark:bg-[#1d1d1d] text-background/80 dark:text-foreground/85 border-background/10 dark:border-foreground/10 hover:border-status/50",
                )}
              >
                Todas ({STACK_GROUPS.length})
              </button>

              {STACK_GROUPS.map((group) => {
                const isActive = activeGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveGroup(group.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "boton-interactivo px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer",
                      isActive
                        ? "bg-status text-white dark:text-[#0b140e] border-status font-semibold"
                        : "bg-white dark:bg-[#1d1d1d] text-background/80 dark:text-foreground/85 border-background/10 dark:border-foreground/10 hover:border-status/50",
                    )}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Editorial Bento Grid (inspired by josetorchi.tecnosoftia.com) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 mb-12">
          {visibleGroups.map((group, idx) => {
            const groupTechs = technologies.filter((t) =>
              group.categories.includes(t.category),
            );
            const spanClass =
              activeGroup !== "todas"
                ? "lg:col-span-6"
                : idx < 2
                  ? "lg:col-span-3"
                  : "lg:col-span-2";

            return (
              <article
                key={group.id}
                className={cn(
                  "tarjeta-taste p-6 flex flex-col justify-between",
                  spanClass,
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md border border-background/10 dark:border-foreground/10 bg-background/5 dark:bg-white/5 text-status font-medium">
                      {group.subtitle}
                    </span>
                    <span className="font-mono text-xs text-background/60 dark:text-foreground/60">
                      {groupTechs.length}{" "}
                      {groupTechs.length === 1 ? "tecnología" : "tecnologías"}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-background dark:text-foreground mb-2">
                    {group.title}
                  </h3>
                  <p className="text-sm text-background/70 dark:text-foreground/75 leading-relaxed mb-5">
                    {group.description}
                  </p>
                </div>

                {/* Inner UI Fragment Tray */}
                <div className="fragmento-ui p-4">
                  <div className="flex items-center justify-between border-b border-background/10 dark:border-foreground/10 pb-2.5 mb-3">
                    <span className="font-mono text-xs font-semibold text-status">
                      {group.metricValue}
                    </span>
                    <span className="text-xs text-background/60 dark:text-foreground/60">
                      {group.metricLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {groupTechs.map((tech) => {
                      const Icon = tech.icon;
                      const activeColor =
                        theme === "light" && tech.lightColor
                          ? tech.lightColor
                          : tech.color;

                      return (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-background/10 dark:border-foreground/10 bg-background/[0.03] dark:bg-white/[0.04] text-background dark:text-foreground"
                        >
                          <Icon size={15} style={{ color: activeColor }} />
                          <span>{tech.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Lauren's Signature Interactive Glowing Marquee Strip */}
        <div className="relative overflow-hidden pt-2">
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-32 z-10 pointer-events-none bg-linear-to-r from-foreground dark:from-background to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-32 z-10 pointer-events-none bg-linear-to-l from-foreground dark:from-background to-transparent" />

          <motion.div
            className="flex gap-5 md:gap-8 items-center py-4 px-4"
            style={{ width: "max-content" }}
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
            whileHover={{ transition: { duration: 9999 } }}
          >
            {allTech.map((tech, i) => (
              <TechCard key={i} tech={tech} />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
