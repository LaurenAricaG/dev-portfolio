"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { menuItems } from "@/config/header.config";
import { cn } from "@/utils/cn.utils";

interface MenuLinksProps {
  onClick?: () => void;
  className?: string;
  itemClassName?: string;
  variant?: "pill" | "mobile";
}

const MenuLinks = ({
  onClick,
  className = "",
  itemClassName = "",
  variant = "pill",
}: MenuLinksProps) => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const hash = window.location.hash.replace("#", "");
    if (hash) setActiveSection(hash);

    const sections = ["hero", "projects", "about", "contact"];

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.25;

      let current = "hero";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // METADATA
  useEffect(() => {
    if (pathname !== "/") return;
    const titles: Record<string, string> = {
      hero: "Inicio",
      projects: "Proyectos",
      about: "Sobre Mí",
      contact: "Contacto",
    };

    document.title = `Lauren Arica | ${titles[activeSection] ?? "Inicio"}`;
  }, [activeSection, pathname]);

  return (
    <ul className={className}>
      {menuItems.map((item) => {
        const Icon = item.icon;

        const isActive =
          item.path === "/projects"
            ? pathname.startsWith("/projects") || activeSection === "projects"
            : pathname === "/" && activeSection === item.id;

        return (
          <li key={item.id}>
            <Link
              href={item.path}
              onClick={() => {
                onClick?.();
                if (item.id !== "projects" && pathname === "/") {
                  setTimeout(() => {
                    document
                      .getElementById(item.id)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }
              }}
              className={cn(
                "boton-interactivo flex items-center gap-2 transition-all",
                variant === "pill"
                  ? cn(
                      "px-4 py-1.5 rounded-full text-sm font-medium",
                      isActive
                        ? "boton-pildora-magico font-semibold"
                        : "text-background/75 dark:text-foreground/80 hover:text-background dark:hover:text-foreground",
                    )
                  : cn(
                      "py-2.5 px-3 rounded-xl text-base font-medium border-b border-background/10 dark:border-foreground/10",
                      isActive
                        ? "text-status font-semibold"
                        : "text-background/80 dark:text-foreground/85 hover:text-status",
                    ),
                itemClassName,
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="text-sm shrink-0" />
              <span>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default MenuLinks;
