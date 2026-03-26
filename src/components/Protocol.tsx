"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ProtocolCard = ({ step, title, description, children }: any) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 10% ",
          end: "bottom 10%",
          pin: true,
          pinSpacing: false,
          scrub: true,
        },
      });

      // Scale down and fade effect for cards underneath
      gsap.to(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "bottom 90%",
          end: "bottom 10%",
          scrub: true,
        },
        scale: 0.9,
        opacity: 0.5,
        filter: "blur(10px)",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={cardRef}
      className="h-screen w-full flex items-center justify-center p-8 sticky top-0 bg-primary"
    >
      <div className="max-w-7xl w-full h-[80vh] bg-surface/5 border border-surface/10 rounded-[4rem] p-12 md:p-24 flex flex-col md:flex-row gap-16 overflow-hidden">
        <div className="flex-1 flex flex-col justify-center gap-8">
           <span className="font-mono text-accent text-sm tracking-[0.5em] font-bold uppercase">Step {step}</span>
           <h3 className="text-5xl md:text-7xl font-playfair italic text-surface">{title}</h3>
           <p className="max-w-md text-surface/40 leading-relaxed">{description}</p>
        </div>
        <div className="flex-1 flex items-center justify-center relative">
           {children}
        </div>
      </div>
    </div>
  );
};

const RotatingHelix = () => {
  const ref = useRef(null);
  useEffect(() => {
    gsap.to(ref.current, {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
    });
  }, []);
  return (
    <div ref={ref} className="w-64 h-64 border-2 border-accent/20 rounded-full flex items-center justify-center">
       <div className="w-48 h-48 border-2 border-accent/40 rounded-full animate-pulse" />
       <div className="absolute w-1 h-72 bg-gradient-to-b from-transparent via-accent to-transparent rotate-45" />
       <div className="absolute w-1 h-72 bg-gradient-to-b from-transparent via-accent to-transparent -rotate-45" />
    </div>
  );
};

const LaserScanner = () => {
  const laserRef = useRef(null);
  useEffect(() => {
    gsap.to(laserRef.current, {
      y: 200,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);
  return (
    <div className="relative w-64 h-64 border border-surface/10 rounded-2xl overflow-hidden bg-surface/5">
       <div className="grid grid-cols-10 grid-rows-10 w-full h-full opacity-20">
          {Array.from({ length: 100 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-surface/20" />
          ))}
       </div>
       <div ref={laserRef} className="absolute left-0 right-0 h-[2px] bg-accent shadow-[0_0_15px_rgba(201,168,76,0.8)]" />
    </div>
  );
};

const PulsingWaveform = () => {
  return (
    <div className="w-64 h-32 flex items-center justify-center gap-1">
       {Array.from({ length: 20 }).map((_, i) => (
         <div 
           key={i} 
           className="w-1 bg-accent/60 rounded-full animate-bounce"
           style={{ 
             height: `${20 + Math.random() * 80}%`,
             animationDelay: `${i * 0.1}s`,
             animationDuration: '1.2s'
           }}
         />
       ))}
    </div>
  );
};

const Protocol = () => {
  return (
    <section className="relative">
      <ProtocolCard 
        step="01" 
        title="Spectral Audit" 
        description="Comprehensive analysis of regional market intent and architectural authority gaps."
      >
        <RotatingHelix />
      </ProtocolCard>
      
      <ProtocolCard 
        step="02" 
        title="Authority Injection" 
        description="Strategic deployment of localized authority signals to stabilize your presence in the local index."
      >
        <LaserScanner />
      </ProtocolCard>
      
      <ProtocolCard 
        step="03" 
        title="Dominance Stabilization" 
        description="Continuous monitoring and synchronization of cross-node reputation metrics."
      >
        <PulsingWaveform />
      </ProtocolCard>
    </section>
  );
};

export default Protocol;
