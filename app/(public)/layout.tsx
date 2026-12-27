import Nav from "@/components/layout/Nav/Nav";
import Footer from "@/components/layout/Footer/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:items-center focus:min-h-11 focus:bg-accent focus:text-accent-dark focus:px-4 focus:py-3 focus:text-sm focus:font-bold"
      >
        Skip to content
      </a>
      <Nav />
      <div id="content" className="flex-1 flex flex-col">
        {children}
      </div>
      <Footer />
    </>
  );
}
