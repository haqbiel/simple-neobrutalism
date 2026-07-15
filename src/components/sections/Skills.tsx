"use client";
import { Sparkles } from "lucide-react";
import ScrollReveal from "../Reactbits/ScrollReveal";

const skills = [
  { name: "Next.js", color: "bg-neo-primary", logo: "https://cdn.simpleicons.org/nextdotjs/111111" },
  { name: "React", color: "bg-neo-secondary", logo: "https://cdn.simpleicons.org/react/111111" },
  { name: "Tailwind CSS", color: "bg-neo-accent", logo: "https://cdn.simpleicons.org/tailwindcss/111111" },
  { name: "TypeScript", color: "bg-white", logo: "https://cdn.simpleicons.org/typescript/111111" },
  { name: "Node.js", color: "bg-neo-accent", logo: "https://cdn.simpleicons.org/nodedotjs/111111" },
  { name: "SQL", color: "bg-neo-secondary", logo: "https://cdn.simpleicons.org/sqlite/111111" },
  { name: "GSAP", color: "bg-neo-primary", logo: null },
  { name: "Three.js", color: "bg-white", logo: "https://cdn.simpleicons.org/three.js/111111" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-4 sm:px-8 bg-neo-dark text-neo-light relative z-10 border-t-8 border-neo-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-6xl font-black uppercase mb-16 text-neo-accent border-b-8 border-neo-accent inline-block pb-2">
            Tech Stack
          </h2>
        </ScrollReveal>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <ScrollReveal key={skill.name} delay={index * 0.1}>
              <div className={`neo-card ${skill.color} text-neo-dark p-6 sm:p-8 aspect-square flex flex-col items-center justify-center gap-4 text-center transform transition-transform hover:scale-105 hover:-rotate-3`}>
                {skill.logo ? (
                  <img src={skill.logo} alt={skill.name} className="w-12 h-12 sm:w-16 sm:h-16" />
                ) : (
                  <Sparkles size={48} className="text-neo-dark" />
                )}
                <h3 className="text-2xl sm:text-3xl font-black uppercase">
                  {skill.name}
                </h3>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
