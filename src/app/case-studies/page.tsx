import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CaseStudiesPage() {
  const cases = [
    {
      title: "Apex Dental Group: 340% Authority Scaling in 6 Months.",
      desc: "How a multi-clinic enterprise dominated the Texas dental market through aggressive spectral injection.",
      result: "+340% CALL VOLUME",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2670&auto=format&fit=crop"
    },
    {
      title: "Dr. Sterling Orthodontics: Regional Dominance via Spectral Analysis.",
      desc: "Capturing 82% of regional high-intent search traffic through precise intent-gap modeling.",
      result: "82% MARKET CAPTURE",
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2670&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Architectural Evidence." 
        subtitle="Empirical proof of spectral dominance across elite dental markets."
        breadcrumb="Case Studies"
      />
      
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-7xl mx-auto flex flex-col gap-24">
            {cases.map((caseStudy, i) => (
              <div 
                key={i} 
                className={cn(
                  "group flex flex-col lg:flex-row gap-16 items-center",
                  i % 2 === 1 && "lg:flex-row-reverse"
                )}
              >
                 <div className="flex-1 rounded-[4rem] overflow-hidden bg-primary h-[500px] relative">
                    <img 
                      src={caseStudy.image} 
                      alt="" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                    <div className="absolute bottom-12 left-12">
                       <div className="bg-accent text-primary px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                          {caseStudy.result}
                       </div>
                    </div>
                 </div>
                 <div className="flex-1 flex flex-col gap-8">
                    <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-accent">Evidence File 0{i + 1}</span>
                    <h2 className="text-4xl md:text-6xl font-playfair italic leading-tight">{caseStudy.title}</h2>
                    <p className="text-lg opacity-60 leading-relaxed">{caseStudy.desc}</p>
                    <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest group-hover:text-accent transition-colors">
                       Read Protocol <ArrowRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>
            ))}
         </div>
      </section>

      <Footer />
    </div>
  );
}

