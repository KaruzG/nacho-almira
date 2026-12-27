const styles = {
  footer: "gutter py-4 border-t border-secondary-dark/10 flex flex-wrap items-center justify-between gap-2 text-xs text-secondary-dark",
  status: "flex items-center gap-2",
  dot: "w-1.5 h-1.5 rounded-full bg-green-500",
};

export default function AdminFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.status}>
        <span className={styles.dot} aria-hidden />
        <span>SYSTEM ONLINE</span>
      </div>
      <span>© 2026 NACHO ALMIRA. ALL RIGHTS RESERVED.</span>
    </footer>
  );
}
