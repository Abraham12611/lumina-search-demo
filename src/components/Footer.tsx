"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className="bg-primary pt-32 pb-16 px-8 rounded-t-[4rem] border-t border-surface/5">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          {/* Brand Col */}
          <div className="md:col-span-2 flex flex-col gap-8">
            <Link href="/" className="text-3xl font-bold tracking-tighter text-surface uppercase">
              LUMINA SEARCH
            </Link>
            <p className="max-w-sm text-surface/40 leading-relaxed italic font-playfair text-xl">
              "Bringing spectral clarity to the invisible architecture of local markets."
            </p>
            <div className="flex items-center gap-3 bg-surface/5 w-fit px-4 py-2 rounded-full border border-surface/10">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
               <span className="text-[10px] uppercase tracking-widest font-mono text-surface/60">System Operational</span>
            </div>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col gap-6">
            <h5 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Protocol</h5>
            <div className="flex flex-col gap-4 text-sm text-surface/40 font-medium">
               <Link href="/services" className="hover:text-surface transition-colors">Services</Link>
               <Link href="/case-studies" className="hover:text-surface transition-colors">Architecture</Link>
               <Link href="/pricing" className="hover:text-surface transition-colors">Investment</Link>
               <Link href="/blog" className="hover:text-surface transition-colors">Insights</Link>
            </div>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col gap-6">
            <h5 className="text-xs uppercase tracking-[0.3em] font-bold text-accent">Company</h5>
            <div className="flex flex-col gap-4 text-sm text-surface/40 font-medium">
               <Link href="/about" className="hover:text-surface transition-colors">Our Manifesto</Link>
               <Link href="/contact" className="hover:text-surface transition-colors">Contact</Link>
               <Link href="/privacy-policy" className="hover:text-surface transition-colors">Privacy</Link>
               <Link href="/terms-of-service" className="hover:text-surface transition-colors">Terms</Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-surface/5 gap-8">
           <span className="text-[10px] uppercase tracking-widest font-mono text-surface/20">
             © 2026 LUMINA SEARCH ARCHITECTURAL DOMINANCE. ALL RIGHTS RESERVED.
           </span>
           <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-surface/40">
              <span className="cursor-not-allowed">LinkedIn</span>
              <span className="cursor-not-allowed">X / Twitter</span>
              <span className="cursor-not-allowed">Instagram</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
