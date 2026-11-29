import { createElement, ReactNode } from "react";
import { cn } from "@/utils/cn.utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface Props {
  label?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  level?: HeadingLevel;
  id?: string;
  className?: string;
  rightSlot?: ReactNode;
}

const Title = (props: Props) => {
  const {
    label,
    title,
    subtitle,
    description,
    level = "h2",
    id,
    className = "",
    rightSlot,
  } = props;

  if (!title && !label) return null;

  const headingId =
    id || (title ? title.toLowerCase().replace(/\s+/g, "-") : undefined);

  const fullTitle = subtitle ? `${title} ${subtitle}` : title;

  return (
    <header
      className={cn(
        "mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6",
        className,
      )}
    >
      <div className="flex-1 min-w-0 max-w-2xl">
        {label && (
          <div
            className="flex items-center gap-2 mb-2.5"
            role="doc-subtitle"
            aria-label="Etiqueta de sección"
          >
            <span className="h-2 w-2 rounded-full bg-status" />
            <span className="text-status font-mono text-xs tracking-wider uppercase font-medium">
              {label}
            </span>
          </div>
        )}

        {title &&
          createElement(
            level,
            {
              id: headingId,
              className:
                "text-3xl sm:text-4xl font-bold text-background dark:text-foreground tracking-tight leading-tight",
              title: fullTitle,
            },
            <>
              {title}{" "}
              {subtitle && (
                <span
                  className="relative inline-block text-status"
                  aria-label={subtitle}
                >
                  {subtitle}
                </span>
              )}
            </>,
          )}

        {description && (
          <p className="mt-2.5 text-base sm:text-lg text-background/65 dark:text-foreground/65 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {rightSlot && (
        <div className="w-full lg:w-auto lg:max-w-[52%] flex lg:justify-end">
          {rightSlot}
        </div>
      )}
    </header>
  );
};

export default Title;
