import Link from "next/link";
import HeroVideo from "./HeroVideo";

const Hero = () => {
  return (
    <section className="w-full flex justify-center" aria-labelledby="hero-title">
      {/* h1 real de la página: el hero es el contenido principal. */}
      <h1 id="hero-title" className="sr-only">
        Nacho Almira — director and editor. Showreel.
      </h1>
      <Link
        href="/projects"
        aria-label="See all projects"
        className="block w-full max-w-[1400px] 2xl:my-8 2xl:px-8 cursor-pointer"
      >
        <HeroVideo title="Showreel" />
      </Link>
    </section>
  );
};

export default Hero;
