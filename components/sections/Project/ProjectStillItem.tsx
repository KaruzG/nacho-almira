"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useImageOrientation } from "@/hooks/useImageOrientation";
import { Skeleton } from "@/components/ui/Skeleton";
import { ProjectStill } from "../Projects/ProjectsGrid";

interface ProjectStillItemProps {
  still: ProjectStill;
  index: number;
}

export default function ProjectStillItem({ still, index }: ProjectStillItemProps) {
  const orientation = useImageOrientation(still.src);
  const [loaded, setLoaded] = useState(false);
  const reduceMotion = useReducedMotion();

  const imageBaseStyles = "w-full h-full object-cover";

  return (
    <motion.div
      className={`relative overflow-hidden w-full h-full ${
        orientation === "horizontal"
          ? "md:col-span-2"
          : "md:col-span-1"
      }`}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: reduceMotion ? 0 : index * 0.1, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      {/* La celda ya tiene alto fijo: el hueco se reserva antes de saber la
          orientación, así la imagen no aparece de golpe. */}
      {!loaded && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
      )}
      <Image
        src={still.src}
        alt={still.alt}
        fill
        sizes={
          orientation === "horizontal"
            ? "(max-width: 768px) 100vw, 66vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
        onLoad={() => setLoaded(true)}
        className={`${imageBaseStyles} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </motion.div>
  );
}
