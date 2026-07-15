"use client";
import ScrollReveal from "../Reactbits/ScrollReveal";

const projects = [
  {
    title: "E-Commerce Brutal",
    desc: "A high-conversion store with a brutalist interface.",
    stack: ["Next.js", "Tailwind", "Stripe"],
    link: "#",
    github: "#"
  },
  {
    title: "Dashboard Neon",
    desc: "Analytics dashboard with high contrast data visualization.",
    stack: ["React", "D3.js", "Node.js"],
    link: "#",
    github: "#"
  },
  {
    title: "Social Sphere",
    desc: "A fast, minimalist social network concept.",
    stack: ["Next.js", "PostgreSQL", "Prisma"],
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-4 sm:px-8 bg-neo-bg relative z-10 border-t-8 border-neo-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-6xl font-black uppercase mb-16 border-b-8 border-neo-dark inline-block pb-2">
            Selected Works
          </h2>
        </ScrollReveal>
        
        <div className="flex flex-col gap-12 sm:gap-24">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={0.1}>
              <div className="neo-card bg-white p-8 sm:p-12 flex flex-col md:flex-row gap-8 items-center group">
                <div className="w-full md:w-1/2 aspect-video bg-neo-accent border-4 border-neo-dark flex items-center justify-center overflow-hidden relative">
                  <div className="text-neo-dark font-black text-2xl uppercase group-hover:scale-110 transition-transform duration-500">
                    Preview Image
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 flex flex-col gap-6">
                  <h3 className="text-3xl sm:text-5xl font-black uppercase">{project.title}</h3>
                  <p className="text-xl font-bold">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-3">
                    {project.stack.map(tech => (
                      <span key={tech} className="bg-neo-dark text-neo-light px-4 py-1 font-bold uppercase text-sm border-2 border-neo-dark">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4 mt-4">
                    <a href={project.link} className="neo-btn text-sm sm:text-base bg-neo-primary">
                      Live Demo
                    </a>
                    <a href={project.github} className="neo-btn text-sm sm:text-base bg-white text-neo-dark hover:bg-neo-secondary">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
