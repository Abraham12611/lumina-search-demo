"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Philosophy = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal-text", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[80dvh] w-full bg-primary overflow-hidden flex items-center justify-center py-32 px-8"
    >
      {/* Background Texture Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop')`, // Minimal texture
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div ref={textRef} className="relative z-10 max-w-7xl w-full flex flex-col gap-16">
        <div className="flex flex-col gap-4 max-w-2xl">
           <span className="reveal-text text-sm font-mono text-accent uppercase tracking-[0.4em] font-bold">The Lumina Methodology</span>
           <p className="reveal-text text-lg text-surface/50 leading-relaxed">
             Most agencies focus on: <span className="text-surface font-medium underline decoration-accent/30">Keywords and vanity metrics.</span>
           </p>
        </div>

        <h2 className="reveal-text text-5xl md:text-8xl font-playfair italic text-surface leading-[1.1]">
          We focus on: <br />
          <span className="text-accent underline decoration-accent/20">Spectral Authority</span> and <br />
          Regional <span className="text-accent">Dominance.</span>
        </h2>

        <div className="reveal-text grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 border-t border-surface/5 pt-12">
           <p className="text-surface/40 leading-relaxed text-sm">
             The regional digital landscape is not a map; it's a spectrum of intent and authority. We don't just optimize for search; we architect the perception of leadership within your market nodes.
           </p>
           <p className="text-surface/40 leading-relaxed text-sm">
             Our proprietary spectral analysis identifies the invisible gaps in local index structures, allowing your enterprise to inject authority exactly where the algorithm demands stability.
           </p>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
