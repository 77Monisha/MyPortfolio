import About from "@/components/portfolio/about";
import Experience from "@/components/portfolio/experience";
import Marquee from "@/components/portfolio/marquee";
import Contact from "@/components/portfolio/views/developer/contact";
import Hero from "@/components/portfolio/views/developer/hero";
import Projects from "@/components/portfolio/views/developer/projects";
import Skills from "@/components/portfolio/views/developer/skills";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteHeader from "@/components/portfolio/site-header";

export default function PortfolioPhaseOne() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-60 rounded-md bg-pf-accent px-4 py-2 text-sm text-pf-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Projects />
        <Marquee />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
