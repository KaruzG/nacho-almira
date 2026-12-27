"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { formatTime } from "@/lib/youtube";

interface VideoControlsProps {
  visible: boolean;
  playing: boolean;
  muted: boolean;
  volume: number;
  current: number;
  duration: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolume: (v: number) => void;
  onSeek: (t: number) => void;
  /** Avisa al contenedor de que el foco entra o sale de los controles. */
  onFocusChange?: (focused: boolean) => void;
}

const iconProps = { width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true } as const;

const Play = () => (<svg {...iconProps} fill="currentColor"><path d="M8 5v14l11-7z" /></svg>);
const Pause = () => (<svg {...iconProps} fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>);
const Vol = () => (<svg {...iconProps} fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z" /><path d="M16 8.5a4 4 0 0 1 0 7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>);
const Mut = () => (<svg {...iconProps} fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z" /><line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>);

/** Botones con zona táctil de 44x44 sin agrandar el icono. */
const buttonClass =
  "tap-target shrink-0 inline-flex items-center justify-center text-secondary hover:text-accent transition-colors disabled:opacity-40";

export default function VideoControls({
  visible,
  playing,
  muted,
  volume,
  current,
  duration,
  onTogglePlay,
  onToggleMute,
  onVolume,
  onSeek,
  onFocusChange,
}: VideoControlsProps) {
  const uid = useId().replace(/[:]/g, "");
  const seekId = `seek-${uid}`;
  const volumeId = `volume-${uid}`;
  const [scrubbing, setScrubbing] = useState<number | null>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const volumeRef = useRef<HTMLInputElement>(null);

  // Al pausar, los controles se quedan visibles.
  const shown = visible || !playing;
  // Mientras se arrastra manda el valor del arrastre; si no, el del reproductor.
  const shownTime = scrubbing ?? current;
  const shownVolume = muted ? 0 : volume;

  useEffect(() => {
    const el = rangeRef.current;
    if (el) {
      const pct = duration > 0 ? Math.min(100, (shownTime / duration) * 100) : 0;
      el.style.setProperty("--seek-progress", `${pct}%`);
    }
    const vol = volumeRef.current;
    if (vol) vol.style.setProperty("--seek-progress", `${shownVolume}%`);
  }, [shownTime, duration, shownVolume]);

  const commitScrub = useCallback(
    (value: number) => {
      onSeek(value);
      setScrubbing(null);
    },
    [onSeek]
  );

  return (
    <div
      className={`absolute z-20 bottom-0 left-0 right-0 px-3 pb-3 pt-10 md:px-6 md:pb-6 bg-linear-to-t from-primary/90 via-primary/60 to-transparent transition-opacity duration-300 ${
        shown ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onFocus={() => onFocusChange?.(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) onFocusChange?.(false);
      }}
    >
      {/* Móvil: barra arriba y botones debajo. Escritorio: una sola fila. */}
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-4 text-secondary">
        <div className="flex items-center order-2 md:order-1 gap-3">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            aria-pressed={playing}
            className={`${buttonClass} h-11 w-11 -ml-2 md:ml-0`}
          >
            {playing ? <Pause /> : <Play />}
          </button>

          <span
            className="text-xs tabular-nums whitespace-nowrap min-w-[4.5rem] text-left"
            aria-hidden="true"
          >
            {formatTime(shownTime)} / {formatTime(duration)}
          </span>
        </div>

        <label htmlFor={seekId} className="sr-only">
          Video position
        </label>
        <input
          ref={rangeRef}
          id={seekId}
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          onKeyDown={(e) => {
            // Las flechas saltan 5 s; el paso fino queda para el puntero.
            const delta = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
            if (!delta) return;
            e.preventDefault();
            commitScrub(Math.max(0, Math.min(duration, shownTime + delta)));
          }}
          value={shownTime}
          onChange={(e) => setScrubbing(Number(e.target.value))}
          onPointerUp={(e) => commitScrub(Number((e.target as HTMLInputElement).value))}
          onKeyUp={() => scrubbing !== null && commitScrub(scrubbing)}
          onBlur={(e) => scrubbing !== null && commitScrub(Number(e.target.value))}
          aria-valuetext={`${formatTime(shownTime)} of ${formatTime(duration)}`}
          className="player-range order-1 md:order-2 flex-1 cursor-pointer"
        />

        <div className="flex items-center order-3 gap-1 md:gap-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted || volume === 0 ? "Unmute video" : "Mute video"}
            aria-pressed={muted || volume === 0}
            className={`${buttonClass} h-11 w-11`}
          >
            {muted || volume === 0 ? <Mut /> : <Vol />}
          </button>

          <label htmlFor={volumeId} className="sr-only">
            Volume
          </label>
          <input
            ref={volumeRef}
            id={volumeId}
            type="range"
            min={0}
            max={100}
            value={shownVolume}
            onChange={(e) => onVolume(Number(e.target.value))}
            aria-valuetext={`${shownVolume}%`}
            className="player-range hidden md:block w-20 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
