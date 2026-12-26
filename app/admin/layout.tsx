import AdminSidebar from "../../components/admin/layout/AdminSidebar";
import AdminFooter from "../../components/admin/layout/AdminFooter";
import Providers from "../Providers";

export const metadata = {
  title: "Admin — NACHO ALMIRA",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <div className="flex min-h-screen bg-primary">
        <AdminSidebar />
        {/* pt-14 deja sitio a la barra superior en móvil; ml-[200px] solo en escritorio. */}
        <div className="flex flex-col flex-1 min-w-0 pt-14 md:pt-0 md:ml-[200px]">
          <main className="flex-1 gutter py-8 md:py-12">{children}</main>
          <AdminFooter />
        </div>
      </div>
    </Providers>
  );
}
