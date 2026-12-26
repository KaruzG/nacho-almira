"use client";

import { motion } from "motion/react";
import ProjectListItem from "./ProjectListItem";
import { ProjectListSkeleton } from "@/components/admin/skeletons/AdminSkeletons";
import { ProjectData } from "@/types/admin";
import { easeInUp } from "@/animations/easeInUp";

interface ProjectListProps {
  projects: ProjectData[];
  loading: boolean;
  onEdit: (project: ProjectData) => void;
  onDelete: (id: string) => void;
  deletingId?: string | null;
  error?: string;
}

export default function ProjectList({
  projects,
  loading,
  onEdit,
  onDelete,
  deletingId = null,
  error = "",
}: ProjectListProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-secondary">
          Existing Works
        </h2>
        <ProjectListSkeleton count={3} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-secondary">
        Existing Works
      </h2>

      {error && (
        <p role="alert" className="text-red-400 text-sm">
          {error}
        </p>
      )}

      {projects.length === 0 && !error ? (
        <p className="text-secondary-dark text-sm py-8 text-center">
          No projects yet. Create your first one!
        </p>
      ) : (
        projects.length > 0 && (
          <motion.div {...easeInUp} className="flex flex-col gap-3">
            {projects.map((project) => (
              <ProjectListItem
                key={project._id}
                project={project}
                onEdit={() => onEdit(project)}
                onDelete={() => onDelete(project._id)}
                deleting={deletingId === project._id}
              />
            ))}
          </motion.div>
        )
      )}
    </div>
  );
}
