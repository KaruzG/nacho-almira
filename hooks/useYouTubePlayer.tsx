import { useCallback, useEffect, useRef, useState } from "react";
import {
  loadYouTubeAPI,
  shouldLoopRestart,
  LOOP_TAIL_SECONDS,
  YTPlayer,
  YTPlayerEvent,
  YTPlayerState,
} from "@/lib/youtube";

/**
 * Margen antes del final en el que se reinicia el vídeo en bucle.
 * Ver `shouldLoopRestart` para el detalle.
 */
export const LOOP_TAIL = LOOP_TAIL_SECONDS;

export function useYouTubePlayer({
  videoId,
  loop = true,
  loopTail = LOOP_TAIL_SECONDS,
  onReady,
}: {
  videoId: string;
  loop?: boolean;
  loopTail?: number;
  onReady?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const readyRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(100);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffering, setBuffering] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let destroyed = false;
    let tail = loopTail;
    const host = hostRef.current;
    if (!host) return;

    // La API de YouTube sustituye el elemento que le pasas por un iframe: le
    // damos un hijo nuevo en cada montaje para no quedarnos con un nodo muerto.
    const mountPoint = document.createElement("div");
    host.replaceChildren(mountPoint);

    loadYouTubeAPI()
      .then((yt) => {
        if (destroyed || !yt?.Player) return;

        playerRef.current = new yt.Player(mountPoint, {
          width: "100%",
          height: "100%",
          videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
          },
          events: {
            onReady: (e: YTPlayerEvent) => {
              if (destroyed) return;
              const d = e.target.getDuration();
              setDuration(d);
              setCurrent(e.target.getCurrentTime());
              e.target.setVolume(100);
              // El corte de bucle nunca debe superar un cuarto del vídeo.
              tail = d ? Math.min(loopTail, d / 4) : loopTail;
              readyRef.current = true;
              onReady?.();
              e.target.playVideo();
            },
            onStateChange: (e: YTPlayerEvent) => {
              setPlaying(e.data === YTPlayerState.PLAYING);
              setBuffering(e.data === YTPlayerState.BUFFERING);
              if (e.data === YTPlayerState.ENDED) {
                if (loop) {
                  e.target.seekTo(0, true);
                  e.target.playVideo();
                } else {
                  setPlaying(false);
                }
              }
            },
            onError: () => setFailed(true),
          },
        });

        intervalRef.current = setInterval(() => {
          const p = playerRef.current;
          if (!p?.getCurrentTime) return;
          const cur = p.getCurrentTime();
          const dur = p.getDuration();
          setCurrent(cur);
          if (dur && dur !== duration) setDuration(dur);
          // Reinicia antes del final: el último tramo solo tiene la pantalla
          // de recomendados de YouTube.
          if (loop && shouldLoopRestart(cur, dur, tail)) p.seekTo(0, true);
        }, 250);
      })
      .catch(() => setFailed(true));

    return () => {
      destroyed = true;
      readyRef.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
      playerRef.current?.destroy?.();
      playerRef.current = null;
      host.replaceChildren();
    };
    // onReady se lee solo en el arranque del reproductor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId, loop, loopTail]);

  const togglePlay = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) {
      p.pauseVideo();
    } else {
      p.playVideo();
    }
  }, [playing]);

  const toggleMute = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) {
      p.unMute();
      if (volume === 0) {
        p.setVolume(100);
        setVolume(100);
      }
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  }, [muted, volume]);

  const changeVolume = useCallback(
    (v: number) => {
      const p = playerRef.current;
      if (!p) return;
      p.setVolume(v);
      setVolume(v);
      if (v === 0) {
        p.mute();
        setMuted(true);
      } else if (muted) {
        p.unMute();
        setMuted(false);
      }
    },
    [muted]
  );

  const seek = useCallback((t: number) => {
    playerRef.current?.seekTo(t, true);
    setCurrent(t);
  }, []);

  const seekBy = useCallback((delta: number) => {
    const p = playerRef.current;
    if (!p) return;
    const dur = p.getDuration();
    const next = Math.max(0, Math.min(dur ? dur - 0.2 : p.getCurrentTime() + delta, p.getCurrentTime() + delta));
    p.seekTo(next, true);
    setCurrent(next);
  }, []);

  return {
    hostRef,
    state: { playing, muted, volume, current, duration, buffering, failed },
    actions: { togglePlay, toggleMute, changeVolume, seek, seekBy },
  };
}
