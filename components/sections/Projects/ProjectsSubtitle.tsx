import ProjectsTags from "./ProjectsTags";

interface ProjectsSubtitleProps {
  title: string;
  tag: string;
}

export default function ProjectsSubtitle({ title, tag }: ProjectsSubtitleProps) {
  return (
    <div className="flex flex-col px-2 gap-1">
      <h2 className="uppercase text-xl sm:text-2xl font-bold text-secondary transition-colors duration-300 break-words">
        {title}
      </h2>
      <ProjectsTags tag={tag} />
    </div>
  );
}
