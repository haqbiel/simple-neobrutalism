"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollFloat from "../Reactbits/ScrollFloat";

gsap.registerPlugin(ScrollTrigger);

const shapes = [
  { type: "circle", size: 280, color: "bg-neo-primary", top: "10%", left: "5%", duration: 12, delay: 0 },
  { type: "circle", size: 140, color: "bg-neo-secondary", top: "65%", left: "15%", duration: 18, delay: 2 },
  { type: "square", size: 180, color: "bg-neo-accent", top: "20%", right: "8%", duration: 15, delay: 1 },
  { type: "square", size: 100, color: "bg-neo-primary", bottom: "15%", right: "20%", duration: 20, delay: 3 },
  { type: "circle", size: 100, color: "bg-neo-accent", top: "45%", left: "40%", duration: 14, delay: 4 },
  { type: "square", size: 220, color: "bg-neo-secondary", bottom: "25%", left: "55%", duration: 16, delay: 0.5 },
  { type: "circle", size: 60, color: "bg-neo-primary", top: "75%", right: "35%", duration: 22, delay: 1.5 },
];

const keyframes = `
@keyframes float-up {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-40px) rotate(8deg); }
}
@keyframes float-down {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(40px) rotate(-8deg); }
}
@keyframes float-sideways {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(20px, -25px) rotate(5deg); }
  66% { transform: translate(-15px, 15px) rotate(-5deg); }
}
@keyframes spin-slow {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shapes = containerRef.current?.querySelectorAll(".hero-shape");
    if (!shapes) return;

    gsap.fromTo(
      shapes,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 0.6,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
      }
    );
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative h-screen w-full bg-neo-dark overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: keyframes }} />

      {shapes.map((shape, i) => (
        <div
          key={i}
          className={`hero-shape absolute rounded-lg neo-border ${shape.color} opacity-0`}
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
            borderRadius: shape.type === "circle" ? "50%" : "0%",
            animation: `${["float-up", "float-down", "float-sideways", "spin-slow"][i % 4]} ${shape.duration}s ease-in-out ${shape.delay}s infinite`,
          }}
        />
      ))}

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 mix-blend-difference text-neo-light pointer-events-none">
        <ScrollFloat speed={2}>
          <h1 className="text-[12vw] sm:text-[8vw] font-black uppercase leading-none text-center">
            John Doe
          </h1>
        </ScrollFloat>
        <ScrollFloat speed={1.5}>
          <p className="text-xl sm:text-3xl font-bold mt-4 uppercase tracking-widest text-neo-accent border-4 border-neo-accent px-6 py-2 bg-neo-dark">
            Junior Fullstack Developer
          </p>
        </ScrollFloat>
      </div>
    </section>
  );
}
