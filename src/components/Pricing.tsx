"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PricingCard = ({ name, price, description, features, accent = false }: any) => {
  return (
    <div 
      className={cn(
        "flex-1 p-10 rounded-[3rem] border flex flex-col gap-8 transition-all duration-500",
        accent 
          ? "bg-accent border-accent shadow-2xl shadow-accent/20 scale-105 z-10" 
          : "bg-surface/5 border-surface/10 hover:bg-surface/10"
      )}
    >
      <div className="flex flex-col gap-2">
         <h4 className={cn("text-sm font-mono tracking-[0.4em] uppercase font-bold", accent ? "text-primary/60" : "text-accent")}>{name}</h4>
         <div className="flex items-baseline gap-1">
            <span className={cn("text-5xl font-playfair italic", accent ? "text-primary" : "text-surface")}>{price}</span>
            <span className={cn("text-sm uppercase tracking-widest opacity-40 font-bold", accent ? "text-primary" : "text-surface")}>/mo</span>
         </div>
      </div>
      
      <p className={cn("text-sm leading-relaxed", accent ? "text-primary/70" : "text-surface/40")}>{description}</p>
      
      <div className="flex flex-col gap-4">
         {features.map((feature: string, i: number) => (
           <div key={i} className="flex items-start gap-3">
              <Check className={cn("w-4 h-4 mt-0.5", accent ? "text-primary" : "text-accent")} />
              <span className={cn("text-xs font-medium tracking-wide", accent ? "text-primary/80" : "text-surface/60")}>{feature}</span>
           </div>
         ))}
      </div>
      
      <Link
        href="/contact"
        className={cn(
          "magnetic-button w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center transition-all",
          accent 
            ? "bg-primary text-surface shadow-xl shadow-primary/20" 
            : "bg-surface text-primary hover:bg-accent"
        )}
      >
        Select Protocol
      </Link>
    </div>
  );
};

const Pricing = () => {
  return (
    <section className="py-32 px-8 flex flex-col items-center gap-24">
       <div className="max-w-3xl text-center flex flex-col gap-6">
          <span className="text-sm font-mono text-accent uppercase tracking-[0.4em] font-bold">Investment Architecture</span>
          <h2 className="text-5xl md:text-7xl font-playfair italic text-surface leading-tight">Elite Performance Packs.</h2>
       </div>

       <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-8 lg:gap-4">
          <PricingCard 
            name="Essential"
            price="4.5k"
            description="Foundational spectral clarity for emerging regional enterprises."
            features={[
              "Spectral Presence Audit",
              "Localized Authority Scaling",
              "Single-Node Dominance",
              "Monthly Insight Protocol"
            ]}
          />
          <PricingCard 
            name="Performance"
            price="8.2k"
            accent={true}
            description="Aggressive dominance architecture for established market leaders."
            features={[
              "Full Spectrum Intelligence",
              "Multi-Node Intent Capture",
              "Priority Authority Injection",
              "Weekly Reputation Sync",
              "Dedicated Protocol Lead"
            ]}
          />
          <PricingCard 
            name="Enterprise"
            price="15k+"
            description="Unrivaled architectural dominance for multi-regional conglomerates."
            features={[
              "Custom Dominance Strategy",
              "Omni-Regional Authority",
              "Predictive Intent Modeling",
              "24/7 Spectral Monitoring",
              "Architectural Advisory"
            ]}
          />
       </div>
    </section>
  );
};


export default Pricing;
