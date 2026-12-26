"use client";

import { useState, useEffect, useCallback } from "react";
import DashboardHeader from "@/components/admin/dashboard/DashboardHeader";
import ProjectForm from "@/components/admin/dashboard/ProjectForm";
import ProjectList from "@/components/admin/dashboard/ProjectList";
import { CategoryOption, ProjectData } from "@/types/admin";

export default function Dashboard() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setProjects(data);
      return true;
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      return false;
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/categories");
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setCategories(data);
      return true;
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      return false;
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const [projectsOk, categoriesOk] = await Promise.all([
        fetchProjects(),
        fetchCategories(),
      ]);
      if (!projectsOk || !categoriesOk) {
        setLoadError("Could not load the dashboard data. Please refresh the page.");
      }
      setLoading(false);
    };
    init();
  }, [fetchProjects, fetchCategories]);

  const handleProjectSaved = async () => {
    setEditingProject(null);
    const ok = await fetchProjects();
    if (ok) setLoadError("");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    setDeletingId(id);
    setDeleteError("");
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Delete failed (${res.status})`);
      await fetchProjects();
    } catch (error) {
      console.error("Failed to delete project:", error);
      setDeleteError("Could not delete the project. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <DashboardHeader totalEntries={projects.length} />

      {loadError && (
        <p role="alert" className="mt-6 text-red-400 text-sm">
          {loadError}
        </p>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
        <ProjectForm
          categories={categories}
          editingProject={editingProject}
          onSaved={handleProjectSaved}
          onCancel={() => setEditingProject(null)}
        />

        <ProjectList
          projects={projects}
          loading={loading}
          onEdit={setEditingProject}
          onDelete={handleDelete}
          deletingId={deletingId}
          error={deleteError}
        />
      </div>
    </div>
  );
}
