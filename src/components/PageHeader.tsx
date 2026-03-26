"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

const PageHeader = ({ title, subtitle, breadcrumb }: PageHeaderProps) => {
  return (
    <section className="relative pt-48 pb-24 px-8 overflow-hidden bg-primary">
       <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />
       
       <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-6">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-surface/40">
             <Link href="/" className="hover:text-accent transition-colors">Home</Link>
             <ChevronRight className="w-3 h-3" />
             <span className="text-accent">{breadcrumb || title}</span>
          </nav>

          <h1 className="text-5xl md:text-8xl font-playfair italic text-surface leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {title}
          </h1>

          {subtitle && (
            <p className="max-w-2xl text-surface/50 text-lg leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              {subtitle}
            </p>
          )}
       </div>
    </section>
  );
};

export default PageHeader;
