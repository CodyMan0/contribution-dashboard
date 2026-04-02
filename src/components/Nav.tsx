"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "hero", label: "소개" },
  { id: "skills", label: "역량" },
  { id: "featured", label: "핵심 기여" },
  { id: "principles", label: "원칙" },
  { id: "contact", label: "커피챗" },
];

export default function Nav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const container = document.querySelector("main");
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => {
            const aIdx = sections.findIndex((s) => s.id === a.target.id);
            const bIdx = sections.findIndex((s) => s.id === b.target.id);
            return bIdx - aIdx;
          });
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { root: container, threshold: 0.2 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        className="flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-card-border shadow-sm cursor-grab active:cursor-grabbing"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        drag
        dragMomentum={false}
        dragElastic={0.1}
      >
        {sections.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
              active === id ? "text-white" : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {active === id && (
              <motion.span
                className="absolute inset-0 bg-accent-strong rounded-full"
                layoutId="nav-active"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </motion.div>
    </nav>
  );
}
