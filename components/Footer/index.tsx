"use client";

import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUp, FiMail } from "react-icons/fi";
import Container from "../layout/Container";
import { cn } from "@/utils/cn.utils";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#e2e2e0] dark:bg-[#111111] border-t border-background/12 dark:border-foreground/12 mt-10">
        <Container className="py-10">
          <div className="hidden" aria-hidden="true">
            <h2>Lauren Arica - Desarrollador Full Stack en Perú</h2>
            <p>Desarrollo de aplicaciones web.</p>
          </div>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-left">
              <p className="font-semibold text-sm text-background dark:text-foreground">
                Lauren <span className="text-status">Arica</span> • Software
                Developer
              </p>
              <p className="text-xs text-background/65 dark:text-foreground/65 mt-1">
                &copy; {currentYear} — Diseñado y desarrollado por{" "}
                <a
                  href="https://github.com/laurenaricag"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-status hover:underline"
                  title="Ver perfil de Lauren Arica"
                >
                  Lauren Arica
                </a>{" "}
                con Next.js, TypeScript y Tailwind CSS.
              </p>
            </div>

            <div className="w-full sm:w-auto flex items-center justify-center sm:justify-end gap-2.5">
              <a
                href="mailto:laurendavid159@gmail.com"
                aria-label="Enviar correo electrónico"
                className="boton-interactivo w-9 h-9 rounded-full border border-background/15 dark:border-foreground/15 bg-foreground/70 dark:bg-background/70 flex items-center justify-center text-background/75 dark:text-foreground/75 hover:text-status hover:border-status/60"
              >
                <FiMail size={15} />
              </a>
              <a
                href="https://github.com/laurenaricag"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Lauren Arica"
                className="boton-interactivo w-9 h-9 rounded-full border border-background/15 dark:border-foreground/15 bg-foreground/70 dark:bg-background/70 flex items-center justify-center text-background/75 dark:text-foreground/75 hover:text-status hover:border-status/60"
              >
                <FaGithub size={15} />
              </a>
              <a
                href="https://linkedin.com/in/lauren-arica-guerrero"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Lauren Arica"
                className="boton-interactivo w-9 h-9 rounded-full border border-background/15 dark:border-foreground/15 bg-foreground/70 dark:bg-background/70 flex items-center justify-center text-background/75 dark:text-foreground/75 hover:text-status hover:border-status/60"
              >
                <FaLinkedinIn size={15} />
              </a>
            </div>
          </div>
        </Container>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver arriba"
        title="Volver arriba"
        className={cn(
          "capsula-nav-flotante boton-interactivo fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer text-background dark:text-foreground hover:text-status hover:border-status/60 transition-all duration-300",
          showScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none",
        )}
      >
        <FiArrowUp size={18} />
      </button>
    </>
  );
};

export default Footer;
