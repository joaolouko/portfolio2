import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";

export default function Main() {
  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <Hero />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
