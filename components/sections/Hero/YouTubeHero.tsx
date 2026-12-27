"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useYouTubePlayer } from "@/hooks/useYouTubePlayer";
import VideoControls from "@/components/ui/VideoControls";
import { Skeleton } from "@/components/ui/Skeleton";

interface YouTubeHeroProps {
  videoId: string;
  videoAspect?: number;
  /** Píxeles recortados arriba/abajo para esconder el chrome de YouTube. */
  chromePad?: number;
  /** Texto alternativo: el vídeo es el contenido principal de la página. */
  title?: string;
}

export default function YouTubeHero({
  videoId,
  videoAspect = 16 / 9,
  chromePad = 48,
  title,
}: YouTubeHeroProps) {
  const [ready, setReady] = useState(false);
  const { hostRef, state, actions } = useYouTubePlayer({
    videoId,
    onReady: () => setReady(true),
  });

  const [controlsVisible, setControlsVisible] = useState(true);
  const [focusWithin, setFocusWithin] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reveal = useCallback(() => {
    setControlsVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsVisible(false), 3000);
  }, []);

  useEffect(() => {
    reveal();
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [reveal]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === " " || e.key === "k" || e.key === "K" || e.key === "Enter") {
      e.preventDefault();
      actions.togglePlay();
      reveal();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      actions.seekBy(5);
      reveal();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      actions.seekBy(-5);
      reveal();
    } else if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      actions.toggleMute();
      reveal();
    }
  };

  const poster = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div
      className="group relative w-full mx-auto overflow-hidden bg-primary"
      style={{ aspectRatio: String(videoAspect) }}
      onMouseMove={reveal}
      onTouchStart={reveal}
      onFocus={() => setFocusWithin(true)}
      onBlur={() => setFocusWithin(false)}
    >
      {/*
        La CAJA tiene el aspecto real -> el layout no mete bandas.
        El iframe se amplía SOLO chromePad px por lado (manteniendo aspecto),
        así se recorta el título/barra de YouTube sin recortar apenas imagen
        y sin que reaparezcan bandas internas.
      */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none [&_iframe]:pointer-events-none"
        style={{
          width: `calc(100% + ${chromePad * videoAspect * 2}px)`,
          height: `calc(100% + ${chromePad * 2}px)`,
        }}
      >
        <div ref={hostRef} className="w-full h-full" />
      </div>

      {/* Mientras el reproductor no está listo: póster del vídeo y, encima, el skeleton. */}
      {!ready && (
        <div className="absolute inset-0 z-10" aria-hidden="true">
          <img
            src={poster}
            alt=""
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
        </div>
      )}

      {/* Capa de interacción: muestra los controles o alterna reproducción. */}
      <button
        type="button"
        aria-label={title ? `Video: ${title}. Show player controls` : "Show player controls"}
        onClick={reveal}
        className="absolute inset-0 z-10 w-full h-full cursor-default"
      />

      {/* Foco de teclado sobre el reproductor completo. */}
      <div
        role="group"
        aria-label={title ? `Video player: ${title}` : "Video player"}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={reveal}
        className="absolute inset-0 z-10 outline-none"
      />

      {state.buffering && ready && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          role="status"
          aria-label="Video loading"
        >
          <span className="h-10 w-10 rounded-full border-2 border-secondary/30 border-t-accent animate-spin" />
        </div>
      )}

      {state.failed && (
        <div
          role="alert"
          className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-primary/90 text-center px-6"
        >
          <p className="text-secondary text-sm">
            This video could not be loaded.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="tap-target text-accent text-sm font-bold underline underline-offset-4"
          >
            Retry
          </button>
        </div>
      )}

      <VideoControls
        visible={controlsVisible || focusWithin}
        {...state}
        onTogglePlay={actions.togglePlay}
        onToggleMute={actions.toggleMute}
        onVolume={actions.changeVolume}
        onSeek={actions.seek}
        onFocusChange={(focused) => {
          setFocusWithin(focused);
          if (focused) reveal();
        }}
      />
    </div>
  );
}
