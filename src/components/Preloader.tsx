"use client";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 10) + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        
        // GSAP Exit animation
        if (containerRef.current) {
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            delay: 0.2,
          });
        }
      }
      setProgress(current);
    }, 40);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neo-dark text-neo-primary"
    >
      <div className="text-[15vw] font-black leading-none">
        {progress}%
      </div>
      <div className="text-2xl font-bold uppercase tracking-widest text-neo-light">
        Loading Assets
      </div>
    </div>
  );
}
