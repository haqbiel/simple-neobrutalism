import Preloader from "@/components/Preloader";
import OptionWheel from "@/components/Reactbits/OptionWheel";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden">
      <Preloader />
      <OptionWheel items={navItems} />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
