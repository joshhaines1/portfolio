import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import ScrollReveal from "@/components/ScrollReveal";
import Work from "@/components/Work";

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-charcoal focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <ScrollReveal />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
