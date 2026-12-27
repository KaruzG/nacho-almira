"use client";

import { useEffect, useRef, useState } from "react";
import AdminSidebarLink from "@/components/admin/layout/AdminSidebarLink";
import AdminSidebarUser from "@/components/admin/layout/AdminSidebarUser";
import { FiGrid, FiUploadCloud, FiFolder, FiSettings, FiMenu, FiX } from "react-icons/fi";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: FiGrid },
  { href: "/admin/uploads", label: "Uploads", icon: FiUploadCloud },
  { href: "/admin/categories", label: "Categories", icon: FiFolder },
  { href: "/admin/settings", label: "Settings", icon: FiSettings },
];

export default function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape cierra el cajón móvil y devuelve el foco al botón que lo abrió.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <aside
      aria-label="Admin"
      className="fixed top-0 left-0 right-0 md:right-auto z-40 md:h-screen md:w-[200px] bg-primary-light border-b md:border-b-0 md:border-r border-secondary-dark/10 flex flex-col"
    >
      {/* Barra superior en móvil: título + botón de menú. */}
      <div className="flex items-center justify-between gap-4 h-14 px-4 md:hidden">
        <span className="text-secondary-dark text-sm font-light tracking-wide">
          Admin Panel
        </span>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="admin-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-secondary hover:text-accent transition-colors cursor-pointer"
        >
          {open ? <FiX size={22} aria-hidden /> : <FiMenu size={22} aria-hidden />}
        </button>
      </div>

      {/* En escritorio: sidebar de 200px. En móvil: cajón desplegable bajo la barra. */}
      <div
        id="admin-mobile-nav"
        className={`${
          open ? "block" : "hidden"
        } absolute top-full left-0 right-0 bg-primary-light border-b border-secondary-dark/10 shadow-lg md:static md:flex md:flex-1 md:flex-col md:border-b-0 md:shadow-none`}
      >
        <div className="hidden md:block px-6 py-8">
          <span className="text-secondary-dark text-sm font-light tracking-wide">
            Admin Panel
          </span>
        </div>

        <nav aria-label="Admin" className="md:flex-1">
          <ul className="flex flex-col gap-1 py-2 md:py-0">
            {sidebarLinks.map((link) => (
              <AdminSidebarLink
                key={link.href}
                {...link}
                onNavigate={() => setOpen(false)}
              />
            ))}
          </ul>
        </nav>

        <AdminSidebarUser />
      </div>
    </aside>
  );
}
