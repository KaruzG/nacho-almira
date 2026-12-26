"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLinks = () => {
    const pathname = usePathname()

    const navLinksStyles = {
        base: "tap-target inline-flex items-center text-sm md:text-[15px] transition-colors duration-200 font-bold tracking-wider",
        active: "text-accent underline underline-offset-5 decoration-2",
        inactive: "text-secondary hover:text-accent"
    }

    const navLinks = [
        { href: "/projects", label: "PROJECTS" },
        { href: "/contact", label: "CONTACT" },
    ]

    return (
        <ul className="flex gap-6 md:gap-12">
            {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`${navLinksStyles.base} ${
                                isActive
                                    ? navLinksStyles.active
                                    : navLinksStyles.inactive
                            }`}
                        >
                            {link.label}
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
};

export default NavLinks;
