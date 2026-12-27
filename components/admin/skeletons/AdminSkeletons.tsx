import { Skeleton, SkeletonControl, SkeletonMedia, SkeletonText } from "@/components/ui/Skeleton";

/** Cabecera del panel: título, contador y botón de nuevo proyecto. */
export function DashboardHeaderSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" role="status" aria-busy="true" aria-label="Loading dashboard">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-32" />
      </div>
      <SkeletonControl width="11rem" />
    </div>
  );
}

/** Formulario de proyecto: una barra por etiqueta y por campo. */
export function ProjectFormSkeleton() {
  return (
    <div className="flex flex-col gap-8" role="status" aria-busy="true" aria-label="Loading project form">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-11 w-full" />
        </div>
      ))}
      <SkeletonText lines={3} />
      <SkeletonControl width="9rem" />
    </div>
  );
}

/** Una fila de la lista de proyectos. */
export function ProjectListRowSkeleton() {
  return (
    <div className="flex items-center gap-4 py-3">
      <Skeleton className="h-12 w-16 shrink-0" />
      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/4" />
      </div>
      <SkeletonControl width="4.5rem" />
    </div>
  );
}

/** Lista completa de proyectos del panel. */
export function ProjectListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="flex flex-col divide-y divide-secondary-dark/10" role="status" aria-busy="true" aria-label="Loading project list">
      {Array.from({ length: count }).map((_, i) => (
        <ProjectListRowSkeleton key={i} />
      ))}
    </div>
  );
}

/** Gestor de categorías. */
export function CategoriesSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-4" role="status" aria-busy="true" aria-label="Loading categories">
      <Skeleton className="h-11 w-full" />
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 py-2">
          <Skeleton className="h-4 w-40" />
          <SkeletonControl width="3.5rem" />
        </div>
      ))}
    </div>
  );
}

/** Estado de los servicios (settings). */
export function ServicesStatusSkeleton() {
  return (
    <div className="flex flex-col gap-4" role="status" aria-busy="true" aria-label="Checking services">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** Tarjeta de subida (uploads). */
export function UploadsSkeleton() {
  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true" aria-label="Loading uploads">
      <SkeletonMedia className="max-w-md" />
      <SkeletonText lines={2} widths={["100%", "70%"]} />
      <SkeletonControl width="8rem" />
    </div>
  );
}
