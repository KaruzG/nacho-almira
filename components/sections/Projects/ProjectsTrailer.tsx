"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface ProjectsTrailerProps {
  trailerUrl?: string;
  fallbackImage?: string;
  title: string;
}

export default function ProjectsTrailer({ trailerUrl, fallbackImage, title }: ProjectsTrailerProps) {
  const containerStyles = "w-full aspect-video overflow-hidden bg-primary-light mb-3 md:mb-5 relative shadow-lg group-hover:shadow-xl transition-shadow duration-500";
  const mediaStyles = "w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] group-hover:scale-105";
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Los trailers no se reproducen hasta que la tarjeta entra en pantalla, y se
  // pausan al salir: con seis tarjetas la página decodifica seis vídeos a la vez.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || reduceMotion) return;

    el.muted = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion, trailerUrl]);

  return (
    <div className={containerStyles}>
      {trailerUrl ? (
        <video
          ref={videoRef}
          src={trailerUrl}
          loop
          muted
          playsInline
          preload="none"
          poster={fallbackImage}
          aria-label={`Preview: ${title}`}
          className={mediaStyles}
        />
      ) : fallbackImage ? (
        <Image
          src={fallbackImage}
          alt={`${title} — still`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={mediaStyles}
          loading="lazy"
        />
      ) : null}
    </div>
  );
}
