import Link from "next/link";

const FooterLinks = () => {

    const navLinksStyles = {
        base: "tap-target inline-flex items-center text-sm transition-colors hover:text-secondary"
    }

    const navLinks = [
        { href: "https://instagram.com/nachoalmira", label: "INSTAGRAM", external: true },
        { href: "/contact", label: "CONTACT", external: false },
    ]

    return (
        <ul className="flex gap-6 md:gap-12">
            {navLinks.map((link) => (
                <li key={link.label}>
                    <Link
                        href={link.href}
                        className={navLinksStyles.base}
                        {...(link.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                    >
                        {link.label}
                    </Link>
                </li>
            ))}
        </ul>
    )
};

export default FooterLinks;
