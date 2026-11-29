import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { cn } from "@/utils/cn.utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/providers";

// METADATA
export const metadata = {
  title: {
    default: "Lauren Arica | Inicio",
  },
  description:
    "Portafolio de Lauren Arica — Software Developer especializado en React, Next.js, TypeScript, Node.js, Laravel y arquitectura web moderna.",
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const themeInitScript = `
(function() {
  try {
    var raw = localStorage.getItem("lauren-theme-storage");
    var theme = raw ? JSON.parse(raw)?.state?.theme : null;
    if (!theme) {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={cn(
          "min-h-screen flex flex-col antialiased bg-foreground text-background dark:bg-background dark:text-foreground selection:bg-status selection:text-background",
          dmSans.variable,
          jetbrainsMono.variable,
          dmSans.className,
        )}
      >
        <Header />

        {/* MAIN ocupa el espacio restante */}
        <main id="contenido-principal" className="flex-1 flex flex-col">
          {children}
          <Providers />
        </main>

        <Footer />
      </body>
    </html>
  );
}
