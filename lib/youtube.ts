// Explicit exported types for the YouTube iframe API surface we use.
export type YTPlayer = {
  getDuration: () => number;
  getCurrentTime: () => number;
  setVolume: (v: number) => void;
  mute: () => void;
  unMute: () => void;
  pauseVideo: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  destroy?: () => void;
};

export type YTPlayerEvent = {
  target: YTPlayer;
  data?: number;
};

export const YTPlayerState = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
} as const;

export type YTGlobal = {
  Player: new (elementId: string | HTMLElement, options?: unknown) => YTPlayer;
  PlayerState: typeof YTPlayerState;
};

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function getYouTubeId(url?: string): string | null {
  if (!url) return null;
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );
  return m ? m[1] : null;
}

let apiPromise: Promise<Window["YT"] | undefined> | null = null;

/** Si la API no responde en este tiempo, se muestra el estado de error. */
const API_TIMEOUT_MS = 8000;

export function loadYouTubeAPI(): Promise<Window["YT"] | undefined> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  // La API puede estar ya cargada (segundo montaje, caché, SPA): en ese caso
  // el evento onYouTubeIframeAPIReady ya pasó y nunca volvería a dispararse.
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      apiPromise = null;
      reject(new Error("YouTube API timeout"));
    }, API_TIMEOUT_MS);

    const done = () => {
      clearTimeout(timeout);
      resolve(window.YT);
    };

    if (!document.getElementById("yt-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      tag.onerror = () => {
        clearTimeout(timeout);
        apiPromise = null;
        reject(new Error("YouTube API failed to load"));
      };
      document.head.appendChild(tag);
    }

    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      done();
    };
  });
  return apiPromise;
}

export function formatTime(s: number): string {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

/**
 * Margen por defecto antes del final en el que se reinicia un vídeo en bucle:
 * el último tramo de un vídeo de YouTube solo tiene la pantalla de
 * recomendados, pero cortar de más se come contenido.
 */
export const LOOP_TAIL_SECONDS = 1.5;

/**
 * ¿Toca reiniciar el vídeo? El corte se limita a un cuarto de la duración para
 * que un vídeo muy corto no quede reducido a su primera mitad.
 */
export function shouldLoopRestart(
  current: number,
  duration: number,
  loopTail: number = LOOP_TAIL_SECONDS
): boolean {
  if (!duration || duration <= 0) return false;
  const tail = Math.min(loopTail, duration / 4);
  return current >= duration - tail;
}

export function getYouTubeAspect(url?: string): number {
  if (url && /youtube\.com\/shorts\//.test(url)) return 9 / 16;
  return 16 / 9;
}