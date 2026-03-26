"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4">
      <div
        className={cn(
          "flex items-center gap-8 px-8 py-3 rounded-full transition-all duration-500 border border-transparent",
          isScrolled
            ? "bg-primary/60 backdrop-blur-xl border-surface/10 py-4 shadow-2xl"
            : "bg-transparent"
        )}
      >
        <Link
          href="/"
          className="text-xl font-bold tracking-tighter text-surface hover:text-accent transition-colors"
        >
          LUMINA SEARCH
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium tracking-wide text-surface/70">
          <Link href="/services" className="hover:text-accent transition-all hover:-translate-y-0.5">
            Services
          </Link>
          <Link href="/case-studies" className="hover:text-accent transition-all hover:-translate-y-0.5">
            Architecture
          </Link>
          <Link href="/blog" className="hover:text-accent transition-all hover:-translate-y-0.5">
            Insights
          </Link>
          <Link href="/about" className="hover:text-accent transition-all hover:-translate-y-0.5">
            Dominance
          </Link>
        </div>
        <Link
          href="/contact"
          className="magnetic-button relative overflow-hidden bg-accent text-primary px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest shadow-lg shadow-accent/20"
        >
          <span className="relative z-10">Audit Protocol</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
