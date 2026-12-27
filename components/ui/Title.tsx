interface TitleProps {
  children: React.ReactNode;
  className?: string;
  /** Nivel del encabezado. Por defecto h2; usa h1 en páginas sin título previo. */
  as?: "h1" | "h2" | "h3";
}

export default function Title({ children, className = "", as = "h2" }: TitleProps) {
  const Tag = as;

  return (
    <Tag className={`text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight text-secondary ${className}`}>
      {children}
    </Tag>
  );
}
