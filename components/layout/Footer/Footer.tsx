import FooterLinks from "./FooterLinks"

const Footer = () => {
    return (
        <footer className="gutter flex flex-col justify-between items-center py-6 md:py-10 text-secondary-dark text-sm md:text-base">
            <div className="w-full border-t border-secondary-dark/40" aria-hidden="true"></div>
            <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full mt-6 gap-4">
                <p className="text-center md:text-left">© 2026 Nacho Almira. All rights reserved.</p>
                <FooterLinks />
            </div>
        </footer>
    )
}

export default Footer
