"use client";

import React, { useState, useEffect, useRef } from "react";
import { Activity, ShieldCheck, Zap, MousePointer2 } from "lucide-react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const DiagnosticShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, label: "Presence Audit", value: "94.2%" },
    { id: 2, label: "Authority Scan", value: "88.1%" },
    { id: 3, label: "Dominance Check", value: "91.5%" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const newCards = [...prev];
        const last = newCards.pop();
        if (last) newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 w-full flex items-center justify-center">
      {cards.map((card, index) => (
        <div
          key={card.id}
          className="absolute w-full max-w-[280px] bg-primary border border-surface/10 p-6 rounded-2xl shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            transform: `translateY(${index * -12}px) scale(${1 - index * 0.05})`,
            zIndex: 30 - index,
            opacity: 1 - index * 0.3,
          }}
        >
          <div className="flex justify-between items-center">
            <span className="text-xs uppercase tracking-widest text-surface/40 font-bold">{card.label}</span>
            <Activity className="w-4 h-4 text-accent" />
          </div>
          <div className="mt-4 text-3xl font-mono text-surface">{card.value}</div>
        </div>
      ))}
    </div>
  );
};

const TelemetryTypewriter = () => {
  const [text, setText] = useState("");
  const messages = [
    "LOCAL INDEX SCANNING...",
    "AUTHORITY INJECTION ACTIVE",
    "STABILIZATION COMPLETE",
    "REPUTATION SYNC IN PROGRESS...",
  ];
  const [msgIndex, setMsgIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < messages[msgIndex].length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + messages[msgIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setMsgIndex((prev) => (prev + 1) % messages.length);
        setCharIndex(0);
        setText("");
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, msgIndex]);

  return (
    <div className="bg-primary/40 rounded-2xl p-6 border border-surface/5 h-48 flex flex-col justify-between">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">Live Feed</span>
      </div>
      <div className="font-mono text-sm text-surface/80 leading-relaxed">
        {text}
        <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />
      </div>
    </div>
  );
};

const ProtocolScheduler = () => {
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      tl.to(cursorRef.current, {
        x: 100,
        y: 60,
        duration: 2,
        ease: "power2.inOut",
      })
      .to(cursorRef.current, { scale: 0.8, duration: 0.2 })
      .add(() => setActiveDay(3))
      .to(cursorRef.current, { scale: 1, duration: 0.2 })
      .to(cursorRef.current, {
        x: 180,
        y: 120,
        opacity: 0,
        duration: 1.5,
        delay: 1,
      })
      .add(() => setActiveDay(null))
      .set(cursorRef.current, { x: 0, y: 0, opacity: 1 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative bg-primary/40 rounded-2xl p-6 border border-surface/5 h-48 overflow-hidden">
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, i) => (
          <div
            key={i}
            className={cn(
              "h-8 flex items-center justify-center rounded-lg text-[10px] font-bold transition-all duration-500",
              activeDay === i 
                ? "bg-accent text-primary" 
                : "bg-surface/5 text-surface/40"
            )}
          >
            {day}
          </div>
        ))}
      </div>
      <div ref={cursorRef} className="absolute top-0 left-0 pointer-events-none">
        <MousePointer2 className="w-6 h-6 text-accent fill-accent" />
      </div>
      <div className="absolute bottom-6 left-6 right-6">
        <div className="h-10 rounded-xl bg-surface/5 flex items-center justify-center border border-surface/10">
           <span className="text-[10px] uppercase tracking-widest font-black text-surface/20">Execute Sync</span>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="py-32 px-8 flex flex-col items-center gap-16">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="group bg-surface rounded-[3rem] p-10 flex flex-col gap-12 border border-surface/10 shadow-2xl">
          <div className="flex flex-col gap-4">
             <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-accent" />
             </div>
             <h3 className="text-3xl font-bold text-primary tracking-tight">Presence Architecture</h3>
             <p className="text-text-dark/60 text-sm leading-relaxed">
               Continuous spectral audit of your regional digital footprint to ensure maximum authority scaling.
             </p>
          </div>
          <DiagnosticShuffler />
        </div>

        {/* Card 2 */}
        <div className="group bg-surface rounded-[3rem] p-10 flex flex-col gap-12 border border-surface/10 shadow-2xl">
          <div className="flex flex-col gap-4">
             <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
             </div>
             <h3 className="text-3xl font-bold text-primary tracking-tight">Spectral Intelligence</h3>
             <p className="text-text-dark/60 text-sm leading-relaxed">
               Real-time local index scanning powered by spectral analysis to identify intent gaps before competitors.
             </p>
          </div>
          <TelemetryTypewriter />
        </div>

        {/* Card 3 */}
        <div className="group bg-surface rounded-[3rem] p-10 flex flex-col gap-12 border border-surface/10 shadow-2xl">
          <div className="flex flex-col gap-4">
             <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                <MousePointer2 className="w-6 h-6 text-accent" />
             </div>
             <h3 className="text-3xl font-bold text-primary tracking-tight">Reputation Protocol</h3>
             <p className="text-text-dark/60 text-sm leading-relaxed">
               Automated synchronization of brand sentiment across regional nodes to maintain dominance stability.
             </p>
          </div>
          <ProtocolScheduler />
        </div>
      </div>
    </section>
  );
};

export default Features;
