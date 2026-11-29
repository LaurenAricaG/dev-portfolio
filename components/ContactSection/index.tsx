"use client";

import { useState } from "react";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { BiMapPin, BiRocket } from "react-icons/bi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from "react-icons/fi";
import { sileo } from "sileo";
import Container from "../layout/Container";
import Title from "../Tittle";

const EMAIL = "laurendavid159@gmail.com";
const GITHUB_URL = "https://github.com/laurenaricag";
const LINKEDIN_URL = "https://linkedin.com/in/lauren-arica-guerrero";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      sileo.error({
        title: "Campos incompletos",
        description: "Por favor completa todos los campos.",
        styles: {
          title: "text-red-500! font-semibold! text-sm!",
          description: "text-red-500! text-xs! text-center!",
          badge: "text-red-500! border!",
        },
        autopilot: { expand: 500, collapse: 5000 },
        roundness: 15,
      });
      return;
    }

    setLoading(true);

    const promise = fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(async (res) => {
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      return data;
    });

    sileo.promise(promise, {
      loading: {
        title: "Enviando mensaje...",
        description: "Por favor espera un momento.",
        styles: {
          title: "text-neutral-500! font-semibold! text-sm!",
          description: "text-neutral-500! text-xs! text-center!",
          badge: "text-neutral-500!",
        },
        roundness: 15,
      },
      success: {
        title: "¡Mensaje enviado!",
        icon: <BiRocket className="size-3.5" />,
        description: "Gracias por escribirme, te responderé pronto.",
        styles: {
          title: "text-status! font-semibold! text-sm!",
          description: "text-status! text-xs! text-center!",
          badge: "text-status! border!",
        },
        autopilot: { expand: 500, collapse: 5000 },
        roundness: 15,
      },
      error: {
        title: "Algo salió mal",
        description: "No se pudo enviar el mensaje, intenta de nuevo.",
        styles: {
          title: "text-red-500! font-semibold! text-sm!",
          description: "text-red-500! text-xs! text-center!",
          badge: "text-red-500! border!",
        },
        autopilot: { expand: 500, collapse: 5000 },
        roundness: 15,
      },
    });

    try {
      await promise;
      setForm({ name: "", email: "", subject: "", message: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 6 Cols: Editorial Intro + Direct Channel Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <Title
              label="04 / Contacto Directo"
              title="Generemos"
              subtitle="valor juntos"
              className="mb-4"
            />

            <p className="text-sm sm:text-base leading-relaxed text-background/70 dark:text-foreground/75 mb-8">
              Disponible para proyectos Full Stack, desarrollo Frontend moderno
              y colaboración en equipos de producto. Escríbeme directamente o
              usa el formulario.
            </p>

            <div className="space-y-3.5">
              {/* Email Card with Copy Button */}
              <div className="tarjeta-taste p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-status/10 border border-status/25 flex items-center justify-center shrink-0">
                    <MdOutlineMarkEmailUnread
                      className="text-status"
                      size={19}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-background/60 dark:text-foreground/60">
                      Correo electrónico
                    </p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-sm sm:text-base font-semibold text-background dark:text-foreground hover:underline truncate block"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(EMAIL, "email")}
                  className="boton-interactivo px-3 py-2 rounded-lg text-xs font-mono border border-background/10 dark:border-foreground/10 bg-background/5 dark:bg-white/5 inline-flex items-center gap-1.5 cursor-pointer shrink-0 text-background dark:text-foreground hover:border-status/50"
                >
                  {copiedKey === "email" ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-status" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="tarjeta-taste p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-status/10 border border-status/25 flex items-center justify-center shrink-0">
                    <BiMapPin className="text-status" size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-background/60 dark:text-foreground/60">
                      Ubicación
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-background dark:text-foreground truncate">
                      Chiclayo, Perú (Remoto / Presencial)
                    </p>
                  </div>
                </div>
              </div>

              {/* GitHub Card */}
              <div className="tarjeta-taste p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-status/10 border border-status/25 flex items-center justify-center shrink-0">
                    <FaGithub className="text-status" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-background/60 dark:text-foreground/60">
                      GitHub
                    </p>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-background dark:text-foreground hover:underline truncate block"
                    >
                      github.com/laurenaricag
                    </a>
                  </div>
                </div>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton-interactivo px-3 py-2 rounded-lg text-xs font-mono border border-background/10 dark:border-foreground/10 bg-background/5 dark:bg-white/5 inline-flex items-center gap-1.5 shrink-0 text-background dark:text-foreground hover:border-status/50"
                >
                  <span>Abrir</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* LinkedIn Card */}
              <div className="tarjeta-taste p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-status/10 border border-status/25 flex items-center justify-center shrink-0">
                    <FaLinkedinIn className="text-status" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-background/60 dark:text-foreground/60">
                      Red Profesional LinkedIn
                    </p>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-background dark:text-foreground hover:underline truncate block"
                    >
                      /in/lauren-arica-guerrero
                    </a>
                  </div>
                </div>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton-interactivo px-3 py-2 rounded-lg text-xs font-mono border border-background/10 dark:border-foreground/10 bg-background/5 dark:bg-white/5 inline-flex items-center gap-1.5 shrink-0 text-background dark:text-foreground hover:border-status/50"
                >
                  <span>Abrir</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="tarjeta-taste p-6 sm:p-8 space-y-5"
              aria-label="Formulario de contacto para Lauren Arica"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-background dark:text-foreground mb-1">
                  Envíame un mensaje
                </h3>
                <p className="text-sm text-background/65 dark:text-foreground/65">
                  Cuéntame sobre tu proyecto, vacante o idea y te responderé a
                  la brevedad.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-hero-muted uppercase tracking-wider mb-1.5"
                  >
                    Nombre *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="w-full h-12 rounded-xl bg-foreground/60 dark:bg-input-bg border border-background/10 dark:border-foreground/10 px-4 text-sm text-background dark:text-foreground placeholder:text-background/40 dark:placeholder:text-description focus:outline-none focus:border-status focus:ring-2 focus:ring-status/25 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-hero-muted uppercase tracking-wider mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full h-12 rounded-xl bg-foreground/60 dark:bg-input-bg border border-background/10 dark:border-foreground/10 px-4 text-sm text-background dark:text-foreground placeholder:text-background/40 dark:placeholder:text-description focus:outline-none focus:border-status focus:ring-2 focus:ring-status/25 transition"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono text-hero-muted uppercase tracking-wider mb-1.5"
                >
                  Asunto *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="¿En qué puedo ayudarte?"
                  className="w-full h-12 rounded-xl bg-foreground/60 dark:bg-input-bg border border-background/10 dark:border-foreground/10 px-4 text-sm text-background dark:text-foreground placeholder:text-background/40 dark:placeholder:text-description focus:outline-none focus:border-status focus:ring-2 focus:ring-status/25 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-hero-muted uppercase tracking-wider mb-1.5"
                >
                  Mensaje *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Cuéntame sobre tu proyecto..."
                  className="w-full rounded-xl bg-foreground/60 dark:bg-input-bg border border-background/10 dark:border-foreground/10 px-4 py-3 text-sm text-background dark:text-foreground placeholder:text-background/40 dark:placeholder:text-description focus:outline-none focus:border-status focus:ring-2 focus:ring-status/25 resize-y transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="boton-interactivo boton-pildora-magico w-full h-12 rounded-xl font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiSend className="w-4 h-4" />
                <span>{loading ? "Enviando..." : "Enviar mensaje"}</span>
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
