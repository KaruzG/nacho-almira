"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { getYouTubeId, getYouTubeAspect } from "@/lib/youtube";
import YouTubeHero from "./YouTubeHero";
import { Skeleton } from "@/components/ui/Skeleton";

interface HeroVideoProps {
  videoUrl?: string;
  /** Opcional: solo si necesitas forzar un aspecto raro (4:3, etc.). */
  videoAspect?: number;
  title?: string;
}

const DEFAULT_VIDEO =
  "https://res.cloudinary.com/dmfyvtezz/video/upload/v1776817190/videoHero_k654bx.mp4";

const HeroVideo = ({ videoUrl, videoAspect, title }: HeroVideoProps) => {
  const ytId = getYouTubeId(videoUrl);
  const aspect = videoAspect ?? getYouTubeAspect(videoUrl);
  const finalUrl = videoUrl || DEFAULT_VIDEO;
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // El atributo `muted` en JSX no siempre llega al DOM: sin esto el navegador
  // puede bloquear el autoplay y el hero se queda en negro.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    if (reduceMotion) {
      el.pause();
      el.removeAttribute("autoplay");
    } else {
      el.play().catch(() => {
        /* autoplay bloqueado: se queda el póster */
      });
    }
  }, [reduceMotion, finalUrl]);

  if (ytId) {
    return (
      <motion.div
        className="w-full relative overflow-hidden"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
      >
        <YouTubeHero videoId={ytId} videoAspect={aspect} title={title} />
      </motion.div>
    );
  }

  return (
    <motion.div
      className="w-full relative overflow-hidden"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      {/* En móvil el hero es más bajo: un vídeo apaisado recortado a 75vh
          deja fuera casi todo el encuadre. */}
      <div className="relative h-[56vh] sm:h-[65vh] md:h-[70vh] bg-primary-light">
        <video
          ref={videoRef}
          src={finalUrl}
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={title ? `Video: ${title}` : "Showreel"}
          onLoadedData={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] ${
            loaded ? "opacity-100" : "opacity-0"
          } ${reduceMotion ? "" : "motion-safe:hover:scale-105"}`}
        />
        {!loaded && !failed && (
          <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
        )}
        {failed && (
          <p
            role="alert"
            className="absolute inset-0 flex items-center justify-center text-secondary-dark text-sm"
          >
            This video could not be loaded.
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default HeroVideo;
