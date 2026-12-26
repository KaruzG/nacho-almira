import {
  LoadingRegion,
  Skeleton,
  SkeletonControl,
  SkeletonMedia,
  SkeletonText,
} from "@/components/ui/Skeleton";

/**
 * Skeleton de la tarjeta de proyecto: media, título y línea de tipo/categoría.
 * Cada barra mide lo que mide el texto real, así el contenido no salta al llegar.
 */
export default function ProjectCardSkeleton() {
  return (
    <LoadingRegion label="Loading project" className="flex flex-col w-full">
      <SkeletonMedia className="mb-3 md:mb-5" />
      <div className="flex flex-col px-2 gap-1">
        {/* Título: text-xl / sm:text-2xl */}
        <Skeleton className="h-7 md:h-8 w-3/4" />
        {/* Tipo / categoría: text-sm */}
        <Skeleton className="h-5 w-1/3" />
      </div>
    </LoadingRegion>
  );
}

/** Rejilla de skeletons con el mismo grid que las tarjetas reales. */
export function ProjectsGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <LoadingRegion
      label="Loading projects"
      className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 lg:gap-y-24 lg:gap-x-12"
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </LoadingRegion>
  );
}

/** Galería completa: título, filtros y rejilla. */
export function ProjectsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <section
      className="w-full pt-10 md:pt-12 pb-24 md:pb-32 flex flex-col items-center bg-primary-light"
      aria-busy="true"
    >
      <div className="w-full max-w-[1400px] gutter">
        <LoadingRegion label="Loading gallery">
          <Skeleton className="h-12 md:h-16 w-64 mb-6 md:mb-8" />
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 md:mb-12">
            <SkeletonControl width="7rem" />
            <SkeletonControl width="5rem" />
            <SkeletonControl width="5rem" />
          </div>
          <ProjectsGridSkeleton count={count} />
        </LoadingRegion>
      </div>
    </section>
  );
}

/** Detalle de proyecto: etiqueta, título, vídeo, descripción, créditos y stills. */
export function ProjectDetailSkeleton() {
  return (
    <section
      className="w-full pt-10 md:pt-12 pb-24 md:pb-32 flex flex-col items-center bg-primary-light"
      aria-busy="true"
    >
      <div className="w-full max-w-[1400px] gutter">
        <LoadingRegion label="Loading project details">
          <Skeleton className="h-5 w-40 mb-3" />
          <Skeleton className="h-10 md:h-14 w-2/3 mb-8 md:mb-10" />
          <SkeletonMedia />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 mt-12 md:mt-16">
            <div className="md:col-span-2 flex flex-col gap-6">
              <Skeleton className="h-7 w-2/3" />
              <SkeletonText lines={4} widths={["100%", "96%", "88%", "60%"]} />
              <SkeletonControl width="10rem" />
            </div>
            <div className="md:col-span-1 flex flex-col gap-4">
              <Skeleton className="h-6 w-40 mb-2" />
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex justify-between gap-4">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <Skeleton className="h-5 w-36 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[250px] md:auto-rows-[350px]">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className={`h-full w-full ${i === 0 ? "md:col-span-2" : ""}`} />
              ))}
            </div>
          </div>
        </LoadingRegion>
      </div>
    </section>
  );
}
