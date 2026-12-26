import { describe, it, expect } from "vitest";
import { shouldLoopRestart, LOOP_TAIL_SECONDS } from "../../lib/youtube";

/**
 * El punto en el que el reproductor reinicia un vídeo en bucle.
 * Antes saltaba 6,2 s antes del final: ese tramo no se veía nunca.
 */
describe("shouldLoopRestart", () => {
  const duration = 100;

  it("no reinicia a mitad de vídeo", () => {
    expect(shouldLoopRestart(50, duration)).toBe(false);
  });

  it("no reinicia justo fuera del margen", () => {
    expect(shouldLoopRestart(duration - LOOP_TAIL_SECONDS - 0.5, duration)).toBe(false);
  });

  it("reinicia dentro del margen final", () => {
    expect(shouldLoopRestart(duration - 1, duration)).toBe(true);
    expect(shouldLoopRestart(duration - LOOP_TAIL_SECONDS, duration)).toBe(true);
  });

  it("nunca corta más de un cuarto del vídeo", () => {
    // Con un margen enorme sobre un vídeo de 100 s, el corte se limita a 25 s.
    expect(shouldLoopRestart(74, duration, 90)).toBe(false);
    expect(shouldLoopRestart(80, duration, 90)).toBe(true);
  });

  it("no reinicia si aún no hay duración", () => {
    expect(shouldLoopRestart(0, 0)).toBe(false);
    expect(shouldLoopRestart(3, NaN)).toBe(false);
  });
});
