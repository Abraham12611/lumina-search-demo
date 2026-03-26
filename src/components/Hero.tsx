"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-text-part", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
      });

      tl.from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
      }, "-=0.6");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden flex flex-col justify-end p-8 md:p-24"
    >
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop')`, // Architectural shadows
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl">
        <h1 ref={headlineRef} className="flex flex-col gap-2">
          <span className="hero-text-part text-2xl md:text-4xl font-bold tracking-tight text-accent/80 uppercase">
            Regional Dominance meets
          </span>
          <span className="hero-text-part text-6xl md:text-[9rem] font-playfair italic leading-[0.85] text-surface">
            Spectral Precision.
          </span>
        </h1>
        
        <div ref={ctaRef} className="mt-12 flex flex-col md:flex-row items-start gap-6">
          <Link
            href="/contact"
            className="magnetic-button group relative overflow-hidden bg-accent text-primary px-10 py-5 rounded-2xl text-lg font-bold uppercase tracking-widest shadow-xl shadow-accent/20 transition-all"
          >
            <span className="relative z-10 italic">Illuminate Your Strategy</span>
          </Link>
          <p className="max-w-xs text-surface/50 text-sm font-medium leading-relaxed tracking-wide uppercase">
            Architectural SEO and local authority scaling for elite regional enterprises.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
