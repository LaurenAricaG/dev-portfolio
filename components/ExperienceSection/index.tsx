"use client";

import type { Experience } from "@/types/experience.types";
import experiencesData from "@/data/experience-data.json";
import CardExperience from "./CardExperience";
import Container from "../layout/Container";
import Title from "../Tittle";

const experiences = experiencesData.experience as Experience[];

const ExperienceSection = () => {
  return (
    <section
      id="about"
      className="relative bg-foreground dark:bg-background py-16 lg:py-24 border-b border-background/10 dark:border-foreground/10"
    >
      <Container>
        <Title
          label="02 / Carrera"
          title="Experiencia"
          subtitle="Profesional"
          description="Trayectoria construyendo interfaces modernas, APIs y soluciones empresariales."
        />

        <div className="space-y-4">
          {experiences.map((exp, i) => (
            <CardExperience key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
