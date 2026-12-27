import Link from 'next/link'

const NavTitle = () => {
  return (
    <Link
        href="/"
        aria-label="Nacho Almira — home"
        className="tap-target inline-flex items-center text-lg md:text-xl font-bold transition-all duration-200 hover:[text-shadow:0_0_1px_var(--color-secondary)]"
    >
        NACHO ALMIRA
    </Link>
  )
}

export default NavTitle
