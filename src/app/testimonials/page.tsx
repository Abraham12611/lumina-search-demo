import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Dr. Michael Rodriguez",
      role: "Owner, Rodriguez Orthodontics",
      content: "Lumina Search's spectral architecture completely transformed our practice. We tripled our patient inquiries in the first quarter and now established a dominant online presence in the Austin market.",
    },
    {
      name: "Sarah Jenkins",
      role: "CMO, Apex Dental Group",
      content: "The level of architectural precision Lumina brings to local SEO is unrivaled. They don't just find keywords; they identify the core intent gaps that other agencies miss entirely.",
    },
    {
      name: "Dr. Elena Vance",
      role: "Founder, Vance Dental Studio",
      content: "Working with Lumina feels like having a secret weapon. Their protocol for authority scaling has made us the inevitable choice for cosmetic dentistry in our region.",
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Protocol Evidence." 
        subtitle="Voices of authority scaling and spectral dominance."
        breadcrumb="Testimonials"
      />
      
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <div key={i} className="group p-12 rounded-[4rem] bg-primary border border-surface/5 hover:border-accent/20 transition-all duration-500 shadow-xl flex flex-col gap-8">
                 <Quote className="w-10 h-10 text-accent opacity-20 group-hover:opacity-100 transition-opacity" />
                 <p className="text-xl font-playfair italic text-surface/80 leading-relaxed italic">"{t.content}"</p>
                 <div className="flex flex-col gap-1 mt-auto">
                    <span className="text-sm font-bold text-surface tracking-tight">{t.name}</span>
                    <span className="text-[10px] uppercase tracking-widest text-accent font-bold">{t.role}</span>
                 </div>
              </div>
            ))}
         </div>
      </section>

      <Footer />
    </div>
  );
}
