"use client";

import { useState } from "react";
import Link from "next/link";
import { FiEye, FiMenu, FiX } from "react-icons/fi";
import Container from "../layout/Container";
import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";
import MenuMobile from "./MenuMobile";

const CV_URL =
  "https://res.cloudinary.com/dmj12lefm/image/upload/v1774194226/CV-LaurenAricaGuerrero.pdf";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 pt-4 pb-2">
      <Container>
        <div className="flex items-center justify-between gap-3">
          {/* Left Capsule Group: Theme Toggle + Ver CV + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="capsula-nav-flotante boton-interactivo hidden sm:inline-flex items-center gap-2 h-11 px-4 rounded-full font-mono font-medium text-xs text-background dark:text-foreground hover:border-status/50"
              aria-label="Ver Currículum Vitae en PDF en una nueva pestaña"
            >
              <FiEye className="w-3.5 h-3.5 text-status" />
              <span>Ver CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="capsula-nav-flotante boton-interactivo md:hidden w-11 h-11 rounded-full flex items-center justify-center cursor-pointer text-background dark:text-foreground"
              aria-expanded={menuOpen}
              aria-label={
                menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
              }
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>

          {/* Center Floating Pill Navbar */}
          <Navbar />

          {/* Right Brand Identity Capsule */}
          <Link
            href="/"
            aria-label="Lauren Arica - Ir al inicio"
            onClick={() => {
              if (
                typeof window !== "undefined" &&
                window.location.pathname === "/"
              ) {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="capsula-nav-flotante boton-interactivo inline-flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-full hover:border-status/50"
          >
            <div className="text-right">
              <p className="text-xs sm:text-sm font-bold leading-none tracking-tight text-background dark:text-foreground">
                Lauren <span className="text-status">Arica</span>
              </p>
              <p className="text-[10px] font-mono opacity-70 hidden sm:block mt-0.5 text-background dark:text-foreground">
                Software Developer
              </p>
            </div>
            <span className="w-8 h-8 rounded-full overflow-hidden border border-status/70 bg-background flex items-center justify-center shrink-0">
              <img
                src="/avatar-3d-lauren.png"
                alt="Mini avatar 3D de Lauren Arica"
                className="w-full h-full object-cover scale-115"
              />
            </span>
          </Link>
        </div>
      </Container>

      <MenuMobile isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
};

export default Header;
