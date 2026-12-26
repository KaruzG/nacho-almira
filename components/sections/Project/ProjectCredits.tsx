"use client";

import { ProjectCredit } from "../Projects/ProjectsGrid";
import { motion, useReducedMotion } from "motion/react";

interface ProjectCreditsProps {
  credits: ProjectCredit[];
}

export default function ProjectCredits({ credits }: ProjectCreditsProps) {
  const roleStyles = "text-sm uppercase tracking-[0.15em] text-secondary-dark";
  const nameStyles = "text-base font-semibold text-secondary";
  const titleStyles = "text-lg font-bold uppercase tracking-wider text-secondary pb-3 border-b border-secondary/20";
  const reduceMotion = useReducedMotion();

  if (credits.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      <motion.h2
        className={titleStyles}
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
      >
        Project Credits
      </motion.h2>

      {/* En móvil se apila; en escritorio, rol a la izquierda y nombre a la derecha. */}
      <dl className="flex flex-col gap-4">
        {credits.map((credit, index) => (
          <motion.div
            key={`${credit.role}-${credit.name}-${index}`}
            className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:items-baseline sm:gap-4 uppercase"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: reduceMotion ? 0 : 0.1 + index * 0.1,
              ease: [0.25, 0.1, 0.25, 1.0]
            }}
          >
            <dt className={roleStyles}>{credit.role}</dt>
            <dd className={`${nameStyles} sm:text-right`}>{credit.name}</dd>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}
