"use client";

import { useRef, useState } from "react";
import Container from "../layout/Container";
import { FiArrowUpRight, FiEye, FiTerminal } from "react-icons/fi";
import {
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { PythonIcon } from "../icons/PythonIcon";

const CV_URL =
  "https://res.cloudinary.com/dmj12lefm/image/upload/v1774194226/CV-LaurenAricaGuerrero.pdf";

const HERO_METRICS = [
  { value: "10+", label: "Proyectos desarrollados" },
  { value: "5", label: "Experiencias laborales" },
  { value: "14+", label: "Tecnologías en stack" },
  { value: "Full Stack", label: "Enfoque modular" },
];

const STACK_PREVIEW = [
  { name: "Next.js & React", role: "Frontend UI", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", role: "Tipado estricto", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", role: "Sistemas de diseño", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", role: "APIs & Servicios", icon: SiNodedotjs, color: "#339933" },
  { name: "PHP & Laravel", role: "Backend & CRM", icon: SiLaravel, color: "#FF2D20" },
  { name: "PostgreSQL", role: "Datos relacionales", icon: SiPostgresql, color: "#4169E1" },
];

const ARCHITECTURE_FLOW = [
  {
    step: "1. Interfaces Modulares (Next.js / React)",
    detail: "Componentes reutilizables, accesibles y SEO técnico",
    icon: SiNextdotjs,
  },
  {
    step: "2. Lógica & Contratos (TypeScript)",
    detail: "Código claro, mantenible y seguro en cada capa",
    icon: SiTypescript,
  },
  {
    step: "3. APIs REST & Servicios (Node / Django / Laravel)",
    detail: "Integración limpia y validaciones robustas",
    icon: PythonIcon,
  },
  {
    step: "4. Persistencia & Despliegue (SQL / Vercel)",
    detail: "Consultas optimizadas y entregas continuas",
    icon: SiPostgresql,
  },
];

type PreviewTab = "stack" | "flujo" | "codigo";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState<PreviewTab>("stack");

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));
    setParallax({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="escenario-hero-3d patron-ondas-radar relative isolate overflow-hidden bg-foreground dark:bg-background text-background dark:text-foreground pt-6 pb-16 lg:pt-10 lg:pb-24 border-b border-background/10 dark:border-foreground/10"
    >
      <Container className="relative">
        {/* Top Status Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6 animar-entrada-1">
          <div className="capsula-nav-flotante inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-medium text-background/80 dark:text-foreground/85">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-status" />
            </span>
            <span>Disponible para trabajar</span>
            <span className="opacity-35">|</span>
            <span className="text-status font-semibold">Ingeniero de sistemas</span>
          </div>
        </div>

        {/* Monumental Display Headline + Centered Levitating 3D Avatar & Satellites */}
        <div className="relative flex flex-col items-center justify-center text-center pt-2 pb-6">
          <h1 className="titulo-monumental-hero animar-entrada-1 relative z-10 flex flex-col items-center uppercase select-none">
            <span
              className="block text-[1.85rem] sm:text-[3rem] md:text-[3.8rem] lg:text-[4.6rem] text-background dark:text-foreground"
              style={{
                transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -6}px, 0)`,
                transition: "transform 260ms var(--curva-salida)",
              }}
            >
              Hola, soy Lauren Arica,
            </span>
            <span
              className="texto-gradiente-status block text-[2.1rem] sm:text-[3.4rem] md:text-[4.3rem] lg:text-[5.3rem] mt-1"
              style={{
                transform: `translate3d(${parallax.x * -16}px, ${parallax.y * -10}px, 0)`,
                transition: "transform 260ms var(--curva-salida)",
              }}
            >
              Software Developer.
            </span>
          </h1>

          {/* 3D Levitating Avatar Stage (centered cleanly below the headline) */}
          <div className="relative z-20 mt-4 sm:mt-6 mb-8 flex items-center justify-center w-full">
            <div className="relative flex items-center justify-center mx-auto">
              {/* Ambient Emerald Glow Behind Avatar */}
              <div
                aria-hidden="true"
                className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl pointer-events-none opacity-65"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34, 197, 94, 0.42) 0%, rgba(34, 197, 94, 0.14) 55%, transparent 75%)",
                  transform: `translate3d(${parallax.x * 24}px, ${parallax.y * 20}px, 0)`,
                  transition: "transform 200ms var(--curva-salida)",
                }}
              />

              {/* Floating Tech Satellites Around Avatar */}
              <div
                aria-hidden="true"
                className="satelite-flotante-1 capsula-nav-flotante flex absolute -left-8 top-2 sm:-left-28 sm:top-8 z-20 items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
              >
                <SiNextdotjs className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-background dark:text-foreground shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold text-background/85 dark:text-foreground/90 whitespace-nowrap">
                  Next.js & React
                </span>
              </div>

              <div
                aria-hidden="true"
                className="satelite-flotante-2 capsula-nav-flotante flex absolute -right-6 top-5 sm:-right-28 sm:top-10 z-20 items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
              >
                <SiTypescript className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3178C6] shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold text-background/85 dark:text-foreground/90 whitespace-nowrap">
                  TypeScript
                </span>
              </div>

              <div
                aria-hidden="true"
                className="satelite-flotante-3 capsula-nav-flotante flex absolute -left-8 bottom-6 sm:-left-32 sm:bottom-12 z-20 items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
              >
                <SiNodedotjs className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#339933] shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold text-background/85 dark:text-foreground/90 whitespace-nowrap">
                  Node.js & Laravel
                </span>
              </div>

              <div
                aria-hidden="true"
                className="satelite-flotante-4 capsula-nav-flotante flex absolute -right-8 bottom-4 sm:-right-32 sm:bottom-12 z-20 items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
              >
                <SiPostgresql className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4169E1] shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold text-background/85 dark:text-foreground/90 whitespace-nowrap">
                  PostgreSQL & MySQL
                </span>
              </div>

              {/* Levitating 3D Avatar with Mouse Tilt */}
              <div className="avatar-3d-levitante">
                <div
                  className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[20rem] lg:h-[20rem] select-none mx-auto"
                  style={{
                    transform: `rotateY(${parallax.x * 16}deg) rotateX(${parallax.y * -14}deg) translate3d(${parallax.x * 14}px, ${parallax.y * 10}px, 24px)`,
                    transition: "transform 180ms var(--curva-salida)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <img
                    src="/avatar-3d-lauren.png"
                    alt="Avatar 3D de Lauren Arica con lentes"
                    width={512}
                    height={512}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-contain drop-shadow-[0_24px_42px_rgba(0,0,0,0.45)] dark:drop-shadow-[0_26px_48px_rgba(0,0,0,0.82)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Primary CTAs + Identity Row (matching reference layout) */}
          <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 pt-2 pb-6 animar-entrada-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <a
                href="#projects"
                className="boton-interactivo boton-pildora-magico inline-flex items-center gap-2 h-12 px-7 rounded-full font-bold text-sm sm:text-base"
              >
                <span>Ver Mis Proyectos</span>
                <FiArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="boton-interactivo boton-secundario-taste inline-flex items-center gap-2 h-12 px-6 rounded-full font-semibold text-sm border border-status/70 bg-white dark:bg-[#1d1d1d] text-background dark:text-foreground"
              >
                <FiEye className="w-4 h-4 text-status" />
                <span>Ver CV</span>
              </a>

              <a
                href="#contact"
                className="boton-interactivo boton-secundario-taste inline-flex items-center gap-2 h-12 px-6 rounded-full font-medium text-sm border border-background/15 dark:border-foreground/15 bg-white dark:bg-[#1d1d1d] text-background dark:text-foreground"
              >
                <span>Conversemos</span>
              </a>
            </div>

            <div className="text-center sm:text-right">
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-background dark:text-foreground">
                Lauren Arica
              </p>
              <p className="text-sm sm:text-base font-medium mt-0.5 text-status">
                Software Developer • Full Stack
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 12-Col Editorial Split: Philosophy + Metrics | Interactive Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-10 border-t border-background/10 dark:border-foreground/10 animar-entrada-4">
          {/* Left 7 Cols */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-background/75 dark:text-foreground/80">
              <strong className="text-background dark:text-foreground font-semibold">
                Programar es tomar decisiones pensando en el futuro.
              </strong>{" "}
              La calidad nace de la claridad y la simplicidad: software fácil de
              entender, mantener y evolucionar con el tiempo — construido con{" "}
              <strong className="text-background dark:text-foreground font-semibold">
                Next.js, React, TypeScript, Node.js, Django y Laravel
              </strong>
              .
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="tarjeta-taste p-4 flex flex-col justify-between"
                >
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-background dark:text-foreground block">
                    {metric.value}
                  </span>
                  <span className="text-xs mt-1 text-background/65 dark:text-foreground/65 block">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Interactive Tabbed Architecture Card */}
          <div className="lg:col-span-5">
            <div className="tarjeta-taste p-3.5 sm:p-4 overflow-hidden">
              <div className="relative rounded-xl border border-background/10 dark:border-foreground/10 bg-[#171717] text-[#eeeeee] p-4 min-h-[290px] flex flex-col justify-between overflow-hidden">
                {/* Subtle Emerald Radial Glow inside Terminal Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl opacity-25"
                  style={{
                    background:
                      "radial-gradient(circle, #22c55e 0%, transparent 70%)",
                  }}
                />

                {/* Card Top Bar + Tabs */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                    <FiTerminal className="w-3.5 h-3.5 text-status" />
                    <span className="font-mono text-[11px] text-[#eeeeee]/90 font-medium">
                      lauren.arica.dev
                    </span>
                  </div>

                  <div className="inline-flex rounded-lg bg-white/5 p-1 border border-white/10">
                    {(
                      [
                        { id: "stack", label: "Stack" },
                        { id: "flujo", label: "Enfoque" },
                        { id: "codigo", label: "Perfil TS" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`boton-interactivo px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer ${activeTab === tab.id
                            ? "bg-status text-[#0b140e] font-semibold"
                            : "text-[#eeeeee]/65 hover:text-[#eeeeee]"
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="relative z-10 mt-4 flex-1 flex flex-col justify-center">
                  {activeTab === "stack" && (
                    <div className="grid grid-cols-2 gap-2">
                      {STACK_PREVIEW.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.name}
                            className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
                          >
                            <span className="w-7 h-7 rounded-md bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                              <Icon
                                className="w-4 h-4"
                                style={{ color: item.color }}
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#eeeeee] truncate">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-[#eeeeee]/60 truncate">
                                {item.role}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activeTab === "flujo" && (
                    <div className="space-y-2">
                      {ARCHITECTURE_FLOW.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.step}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-md bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                                <Icon className="w-3.5 h-3.5 text-status" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#eeeeee] truncate">
                                  {item.step}
                                </p>
                                <p className="text-[11px] text-[#eeeeee]/60 truncate">
                                  {item.detail}
                                </p>
                              </div>
                            </div>
                            <span className="w-2 h-2 rounded-full bg-status shrink-0" />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activeTab === "codigo" && (
                    <div className="font-mono text-xs leading-relaxed overflow-x-auto bg-white/[0.03] border border-white/[0.08] rounded-lg p-3.5">
                      <pre className="text-[11.5px] text-[#eeeeee]/90">
                        <code>{`const developer = {
  nombre: "Lauren Arica",
  rol: "Software Developer",
  ubicacion: "Chiclayo, Perú",
  disponible: true,
  frontend: ["Next.js", "React", "TypeScript", "Tailwind"],
  backend: ["Node.js", "Django", "Laravel"],
  basesDatos: ["PostgreSQL", "MySQL", "SQL Server"],
};`}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
