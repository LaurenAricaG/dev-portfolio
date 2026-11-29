"use client";

import { techConfig } from "@/config/tech.config";
import useThemeStore from "@/store/useTheme";
import { Project } from "@/types/projects.type";
import { cn } from "@/utils/cn.utils";
import Image from "next/image";
import { BsGithub } from "react-icons/bs";
import { FiArrowUpRight, FiGlobe } from "react-icons/fi";

interface CardProjectProps {
  project: Project;
  index?: number;
}

const CardProject = ({ project, index = 0 }: CardProjectProps) => {
  const theme = useThemeStore((state) => state.theme);
  const {
    title,
    description,
    technologies,
    githubUrl,
    liveUrl,
    imageUrl,
    type,
    category,
    period,
    impact,
    pipeline,
  } = project;

  const getTypeBadgeClasses = (
    projectType: "FrontEnd" | "BackEnd" | "FullStack",
  ) => {
    const baseClasses =
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border shrink-0";

    const typeClasses = {
      FrontEnd:
        "bg-blue-500/10 border-blue-400/40 text-blue-500 dark:text-blue-400",
      BackEnd:
        "bg-emerald-500/10 border-emerald-400/40 text-emerald-600 dark:text-emerald-400",
      FullStack:
        "bg-violet-500/10 border-violet-400/40 text-violet-600 dark:text-violet-400",
    };

    return cn(baseClasses, typeClasses[projectType]);
  };

  const getTypeDot = (projectType: "FrontEnd" | "BackEnd" | "FullStack") => {
    const dots = {
      FrontEnd: "bg-blue-400",
      BackEnd: "bg-emerald-400",
      FullStack: "bg-violet-400",
    };
    return cn("w-1.5 h-1.5 rounded-full", dots[projectType]);
  };

  return (
    <article className="tarjeta-taste group flex flex-col justify-between p-5 sm:p-7 h-full">
      <div>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs font-medium text-status">
            {category || `PROYECTO ${String(index + 1).padStart(2, "0")}`}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {period && (
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-background/10 dark:border-foreground/10 bg-background/[0.04] dark:bg-white/[0.05] text-background/70 dark:text-foreground/70">
                {period}
              </span>
            )}
            {type && (
              <span className={getTypeBadgeClasses(type)}>
                <span className={getTypeDot(type)} />
                {type === "FullStack" ? "Full Stack" : type}
              </span>
            )}
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl sm:text-2xl font-bold text-background dark:text-foreground mb-2.5 tracking-tight">
          {title}
        </h3>
        <p className="text-sm sm:text-[15px] text-background/70 dark:text-foreground/75 leading-relaxed mb-4">
          {description}
        </p>

        {/* Optional Production Impact Callout */}
        {impact && (
          <p className="text-xs sm:text-sm p-3.5 rounded-xl border border-background/10 dark:border-foreground/10 bg-background/[0.03] dark:bg-white/[0.04] text-background/85 dark:text-foreground/85 leading-relaxed mb-5">
            <strong className="text-status font-semibold">
              Impacto en producción:{" "}
            </strong>
            {impact}
          </p>
        )}
      </div>

      <div>
        {/* Framed Editorial Visual: Live Pipeline OR Project Screenshot */}
        {pipeline ? (
          <div className="relative rounded-xl overflow-hidden border border-status/20 p-4 sm:p-5 mb-5 bg-gradient-to-br from-status/15 via-background/5 to-status/10 dark:from-status/15 dark:via-[#1f1e1e] dark:to-status/5">
            <div className="relative z-10 fragmento-ui p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-background/10 dark:border-foreground/10 pb-2.5 mb-3 text-xs font-mono">
                <span className="truncate font-semibold text-background dark:text-foreground">
                  {pipeline.filePath}
                </span>
                <span className="px-2 py-0.5 rounded bg-status/15 text-status border border-status/30 shrink-0">
                  {pipeline.statusLabel}
                </span>
              </div>

              <div className="space-y-2">
                {pipeline.steps.map((step) => {
                  const stepTech = techConfig[step.tech];
                  const StepIcon = stepTech?.icon;
                  const stepColor = stepTech
                    ? theme === "dark"
                      ? stepTech.color
                      : stepTech.lightColor || stepTech.color
                    : "#22c55e";

                  return (
                    <div
                      key={step.name}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-background/10 dark:border-foreground/10 bg-background/[0.02] dark:bg-white/[0.03] text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-md bg-white dark:bg-[#242424] border border-background/10 dark:border-foreground/10 flex items-center justify-center shrink-0">
                          {StepIcon && (
                            <StepIcon size={14} style={{ color: stepColor }} />
                          )}
                        </span>
                        <span className="font-medium text-background dark:text-foreground truncate">
                          {step.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 font-mono">
                        <span className="text-background/60 dark:text-foreground/60">
                          {step.time}
                        </span>
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full bg-status",
                            step.active && "animate-ping",
                          )}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden border border-background/10 dark:border-foreground/10 mb-5 bg-background/5 dark:bg-white/5">
            <Image
              src={imageUrl}
              alt={`Captura del proyecto ${title}`}
              fill
              className="imagen-panel-editorial object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(23,23,23,0.05) 0%, rgba(23,23,23,0.45) 100%)",
              }}
            />
          </div>
        )}

        {/* Tech Pills + Actions Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-background/10 dark:border-foreground/10">
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => {
              const config = techConfig[tech];
              if (!config) return null;

              const Icon = config.icon;
              const activeColor =
                theme === "dark"
                  ? config.color
                  : config.lightColor || config.color;
              const activeBg =
                theme === "dark" ? `${activeColor}14` : `${activeColor}10`;

              return (
                <span
                  key={tech}
                  style={{
                    backgroundColor: activeBg,
                    borderColor: `${activeColor}30`,
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-semibold"
                >
                  {Icon && <Icon style={{ color: activeColor }} size={14} />}
                  <span style={{ color: activeColor }}>{tech}</span>
                </span>
              );
            })}
          </div>

          {(liveUrl || githubUrl) && (
            <div className="flex flex-wrap items-center gap-2">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton-interactivo inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-status text-white dark:text-[#0b140e] hover:brightness-105"
                >
                  <FiGlobe className="w-3.5 h-3.5" />
                  <span>Ver en vivo</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton-interactivo boton-secundario-taste inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-background/15 dark:border-foreground/15 bg-background/5 dark:bg-white/5 text-background dark:text-foreground"
                >
                  <BsGithub size={14} />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default CardProject;
