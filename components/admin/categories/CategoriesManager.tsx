"use client";

import { easeInUp } from "@/animations/easeInUp";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { FiLoader, FiTrash2, FiPlusCircle } from "react-icons/fi";

interface Category {
  _id: string;
  name: string;
  slug: string;
}

const styles = {
  card: "bg-primary-light border border-secondary-dark/10 rounded-xl p-6 sm:p-8 max-w-2xl",
  input: "w-full bg-transparent border-b border-secondary-dark/30 focus:border-accent py-3 text-secondary text-sm outline-none transition-colors duration-200",
  button: "px-6 py-3 min-h-11 bg-accent text-accent-dark font-bold text-sm tracking-wider uppercase rounded-sm hover:bg-accent/90 transition-colors disabled:opacity-50 cursor-pointer",
  list: "mt-8 flex flex-col gap-3",
  listItem: "flex items-center justify-between gap-4 p-4 border border-secondary-dark/10 rounded-lg hover:border-secondary-dark/30 transition-colors",
};

export default function CategoriesManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error(err);
      setError("Could not load categories. Please refresh the page.");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setName("");
      await fetchCategories();
    } catch (err) {
      console.error(err);
      setError("Could not add the category. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? Projects using this category might break.")) return;

    setDeletingId(id);
    setError("");
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      await fetchCategories();
    } catch (err) {
      console.error(err);
      setError("Could not delete the category. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <motion.div {...easeInUp} className={styles.card}>
      <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-secondary mb-6 flex items-center gap-2">
        <FiPlusCircle className="text-accent" aria-hidden /> Add Category
      </h2>

      <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4 sm:items-end">
        <div className="flex-1 min-w-0">
          <label htmlFor="category-name" className="block text-xs font-bold tracking-widest uppercase text-secondary-dark mb-2">
            Category Name
          </label>
          <input
            id="category-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ad-Film, Personal, Music Video..."
            className={styles.input}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className={`${styles.button} w-full sm:w-auto`}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-4 text-red-400 text-sm">{error}</p>
      )}

      <div className={styles.list}>
        {categories.map((cat) => (
          <div key={cat._id} className={styles.listItem}>
            <div className="min-w-0">
              <p className="text-secondary font-bold text-sm truncate">{cat.name}</p>
              <p className="text-secondary-dark text-xs mt-1 font-mono truncate">{cat.slug}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(cat._id)}
              disabled={deletingId === cat._id}
              aria-busy={deletingId === cat._id}
              aria-label={`Delete category ${cat.name}`}
              className="tap-target p-2 text-secondary-dark hover:text-red-400 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
            >
              {deletingId === cat._id ? (
                <FiLoader size={18} className="animate-spin" aria-hidden />
              ) : (
                <FiTrash2 size={18} aria-hidden />
              )}
            </button>
          </div>
        ))}
        {categories.length === 0 && !error && (
          <p className="text-secondary-dark text-sm text-center py-4">No categories created yet.</p>
        )}
      </div>
    </motion.div>
  );
}
