"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiCheckCircle, FiExternalLink, FiMapPin } from "react-icons/fi";
import { Experience } from "@/types/experience.types";
import { techConfig } from "@/config/tech.config";
import useThemeStore from "@/store/useTheme";

const typeStyles: Record<string, string> = {
  "Full-time":
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  "Part-time":
    "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30",
  Contract:
    "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30",
  Freelance:
    "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30",
  Internship:
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
};

interface CardExperienceProps {
  exp: Experience;
  index: number;
}

const CardExperience = ({ exp, index }: CardExperienceProps) => {
  const theme = useThemeStore((state) => state.theme);
  const cardRef = useRef<HTMLElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={cardRef}
      className="tarjeta-taste p-6 sm:p-8"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        ease: [0.23, 1, 0.32, 1],
        delay: Math.min(index * 0.06, 0.24),
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Role, Company, Period, Tech Stack */}
        <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-background/10 dark:border-foreground/10 pb-5 lg:pb-0 lg:pr-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-sm shrink-0 select-none"
                  style={{ backgroundColor: exp.accentColor }}
                >
                  {exp.logo}
                </span>
                <span className="font-mono text-xs text-background/65 dark:text-foreground/65">
                  {exp.period}
                </span>
              </div>

              <span
                className={`text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${typeStyles[exp.type] ?? "border-background/15 text-background/70"}`}
              >
                {exp.type}
              </span>
            </div>

            {exp.current && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-status/15 text-status border border-status/30 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-status animate-pulse" />
                Actualidad
              </span>
            )}

            <h3 className="text-lg sm:text-xl font-bold text-background dark:text-foreground leading-snug">
              {exp.position}
            </h3>

            <p className="text-base font-semibold text-status mt-1">
              {exp.company}
            </p>

            {exp.location && (
              <div className="flex items-center gap-1.5 mt-1.5 text-xs font-mono text-background/60 dark:text-foreground/60">
                <FiMapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{exp.location}</span>
                {exp.duration && (
                  <>
                    <span>•</span>
                    <span>{exp.duration}</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-1.5 mt-5">
            {exp.technologies.map((tech) => {
              const config = techConfig[tech];
              if (!config) {
                return (
                  <span
                    key={tech}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg border border-background/10 dark:border-foreground/10 bg-background/5 dark:bg-white/5 text-[11px] font-mono font-medium text-background/80 dark:text-foreground/80"
                  >
                    {tech}
                  </span>
                );
              }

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
                  {Icon && <Icon style={{ color: activeColor }} size={13} />}
                  <span style={{ color: activeColor }}>{tech}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Right 8 Cols: Responsibilities & Links */}
        <div className="lg:col-span-8 flex flex-col justify-center">
          <ul className="space-y-3">
            {exp.responsibilities.map((resp, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-background/80 dark:text-foreground/85"
              >
                <FiCheckCircle className="w-4 h-4 shrink-0 mt-1 text-status" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>

          {(exp.websiteUrl || exp.certificateUrl) && (
            <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-background/10 dark:border-foreground/10">
              {exp.websiteUrl && (
                <a
                  href={exp.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-background/70 dark:text-foreground/70 hover:text-status transition-colors"
                >
                  <FiExternalLink className="w-3.5 h-3.5" />
                  Sitio web
                </a>
              )}
              {exp.certificateUrl && (
                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-background/70 dark:text-foreground/70 hover:text-status transition-colors"
                >
                  <FiExternalLink className="w-3.5 h-3.5" />
                  Certificado
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default CardExperience;
