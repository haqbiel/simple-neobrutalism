"use client";
import ScrollReveal from "../Reactbits/ScrollReveal";
import LogoLoop from "../Reactbits/LogoLoop";

export default function About() {
  return (
    <section id="about" className="py-32 px-4 sm:px-8 bg-neo-bg relative z-10 border-t-8 border-neo-dark">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-6xl font-black uppercase mb-12 border-b-8 border-neo-dark inline-block pb-2">
            About Me
          </h2>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <div className="neo-card bg-neo-light p-8 sm:p-12 mb-24">
            <p className="text-xl sm:text-3xl font-bold leading-relaxed">
              I balance <span className="bg-neo-primary text-neo-light px-2">backend logic</span> with{" "}
              <span className="bg-neo-secondary px-2">frontend creativity</span>. 
              My goal is to build web applications that aren't just functional, but aggressively engaging and performant.
            </p>
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-20 transform -rotate-2 scale-105 border-y-8 border-neo-dark">
        <LogoLoop>
          <span className="text-4xl sm:text-7xl font-black uppercase mx-8">
            Let's build something bold * No excuses * Let's build something bold * No excuses *
          </span>
        </LogoLoop>
      </div>
    </section>
  );
}
