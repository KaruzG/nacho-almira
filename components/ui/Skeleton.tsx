import type { CSSProperties, ElementType } from "react";

/**
 * Primitivas de skeleton, granulares a nivel de texto.
 * La altura de cada barra es la altura de línea real del texto que sustituye,
 * así el contenido no empuja el layout cuando llega.
 */

type SkeletonProps = {
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
};

export function Skeleton({ className = "", style, as: Tag = "span" }: SkeletonProps) {
  return <Tag className={`skeleton ${className}`} style={style} aria-hidden="true" />;
}

/** Sustituye un bloque de texto: una barra por línea, con anchos irregulares. */
export function SkeletonText({
  lines = 3,
  className = "",
  lineClassName = "",
  widths = ["100%", "92%", "78%"],
}: {
  lines?: number;
  className?: string;
  lineClassName?: string;
  widths?: string[];
}) {
  return (
    <span className={`flex flex-col ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={`h-4 my-[0.18em] ${lineClassName}`}
          style={{ width: widths[i % widths.length] }}
        />
      ))}
    </span>
  );
}

/** Sustituye una imagen o un vídeo. */
export function SkeletonMedia({
  className = "",
  aspectRatio = "16 / 9",
}: {
  className?: string;
  aspectRatio?: string;
}) {
  return (
    <Skeleton
      className={`w-full ${className}`}
      style={{ aspectRatio, borderRadius: 2 }}
    />
  );
}

/** Sustituye un control: botón, campo o enlace de acción. */
export function SkeletonControl({
  className = "",
  width = "6rem",
}: {
  className?: string;
  width?: string;
}) {
  return <Skeleton className={`h-6 ${className}`} style={{ width }} />;
}

/**
 * Envuelve una región que carga: anuncia el estado a lectores de pantalla y
 * expone el grupo como región ocupada.
 */
export function LoadingRegion({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label={label}
      className={className}
    >
      {children}
    </div>
  );
}
