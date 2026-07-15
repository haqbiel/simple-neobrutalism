"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function OptionWheel({ items }: { items: {label: string, id: string}[] }) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 hidden md:flex gap-2 sm:gap-4 p-2 bg-neo-light neo-border shadow-neo-sm max-w-2xl">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="px-4 py-2 font-bold uppercase transition-transform hover:-translate-y-1 hover:bg-neo-accent border-2 border-transparent hover:border-neo-dark whitespace-nowrap"
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-8 right-6 z-50 md:hidden p-3 bg-neo-light neo-border shadow-neo-sm"
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>

      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-neo-dark/95 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-6 p-3 bg-neo-light neo-border shadow-neo-sm"
          aria-label="Close menu"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col items-center gap-6">
          {items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-8 py-4 text-2xl font-black uppercase bg-neo-light neo-border shadow-neo transition-all hover:-translate-y-1 hover:bg-neo-accent"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
