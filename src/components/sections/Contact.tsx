"use client";
import ScrollReveal from "../Reactbits/ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-4 sm:px-8 bg-neo-secondary relative z-10 border-t-8 border-neo-dark">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-6xl font-black uppercase mb-16 border-b-8 border-neo-dark inline-block pb-2">
            Let's Talk
          </h2>
        </ScrollReveal>
        
        <div className="flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-1/2">
            <ScrollReveal delay={0.1}>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase text-xl">Name</label>
                  <input type="text" className="neo-border p-4 text-lg bg-white focus:outline-none focus:ring-4 focus:ring-neo-primary focus:shadow-neo transition-shadow" placeholder="JOHN DOE" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase text-xl">Email</label>
                  <input type="email" className="neo-border p-4 text-lg bg-white focus:outline-none focus:ring-4 focus:ring-neo-primary focus:shadow-neo transition-shadow" placeholder="JOHN@DOE.COM" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase text-xl">Message</label>
                  <textarea rows={5} className="neo-border p-4 text-lg bg-white focus:outline-none focus:ring-4 focus:ring-neo-primary focus:shadow-neo transition-shadow" placeholder="YOUR MESSAGE..." />
                </div>
                <button type="submit" className="neo-btn bg-neo-dark text-neo-light w-full text-xl mt-4">
                  Send Message
                </button>
              </form>
            </ScrollReveal>
          </div>
          
          <div className="w-full md:w-1/2 flex flex-col gap-8">
            <ScrollReveal delay={0.2}>
              <h3 className="text-3xl font-black uppercase mb-6">Socials</h3>
              <div className="flex flex-col gap-4">
                <a href="#" className="neo-card bg-neo-light p-6 text-xl font-bold flex justify-between items-center group hover:bg-neo-primary hover:text-white">
                  <span>GITHUB</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </a>
                <a href="#" className="neo-card bg-neo-light p-6 text-xl font-bold flex justify-between items-center group hover:bg-[#0077b5] hover:text-white">
                  <span>LINKEDIN</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </a>
                <a href="#" className="neo-card bg-neo-light p-6 text-xl font-bold flex justify-between items-center group hover:bg-neo-accent">
                  <span>TWITTER</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
