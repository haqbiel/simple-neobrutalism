"use client";
import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";

export default function LogoLoop({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (wrapperRef.current) {
      const inner = wrapperRef.current.children[0] as HTMLElement;
      
      gsap.to(inner, {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "linear"
      });
    }
  }, []);

  return (
    <div className="overflow-hidden whitespace-nowrap w-full neo-border bg-neo-accent py-4" ref={wrapperRef}>
      <div className="inline-block" style={{ width: "fit-content", minWidth: "200%" }}>
        {children}
        {children}
      </div>
    </div>
  );
}
