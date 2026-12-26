export type FilterType = "All projects" | "Personal" | "Ad-Film";

interface ProjectsFilterProps {
  activeFilter: FilterType;
  setActiveFilter: (filter: FilterType) => void;
}

export default function ProjectsFilter({ activeFilter, setActiveFilter }: ProjectsFilterProps) {
  const filterStyles = {
    base: "tap-target inline-flex items-center text-sm transition-colors duration-200 font-bold tracking-wider uppercase hover:cursor-pointer",
    active: "text-accent underline underline-offset-5 decoration-2",
    // Ámbar apagado con contraste suficiente sobre el fondo (#BFA132 -> 4.9:1).
    inactive: "text-accent-muted hover:text-accent"
  };

  const filters: FilterType[] = ["All projects", "Personal", "Ad-Film"];

  return (
    <div
      role="group"
      aria-label="Filter projects by type"
      className="flex flex-wrap gap-x-6 gap-y-2 mb-10 md:mb-12"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter;

        return (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            aria-pressed={isActive}
            className={`${filterStyles.base} ${
              isActive ? filterStyles.active : filterStyles.inactive
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
