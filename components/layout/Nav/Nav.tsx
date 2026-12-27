"use client"

import useHandleScroll from "@/hooks/useHandleScroll"
import NavTitle from "./NavTitle"
import NavLinks from "./NavLinks"

const Nav = () => {
    const scrolled = useHandleScroll({threshold: 25})

    const navStyles = {
        base: "gutter flex justify-between items-center gap-4 sticky top-0 z-50 transition-all duration-300 bg-primary/50 backdrop-blur-sm shadow-lg shadow-black/40",
        scrolled: "py-2 md:py-3",
        default: "py-3 md:py-6"
    }

    return (
        <nav
            aria-label="Main"
            className={`${navStyles.base} ${scrolled ? navStyles.scrolled : navStyles.default}`}
        >
            <NavTitle />
            <NavLinks />
        </nav>
    )
}

export default Nav
