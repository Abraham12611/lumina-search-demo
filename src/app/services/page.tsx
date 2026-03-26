import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { ShieldCheck, Zap, MousePointer2, BarChart3, Globe, Target } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Omni-Channel Presence",
      desc: "Architecting a unified digital footprint across all regional touchpoints.",
      icon: Globe,
    },
    {
      title: "Localized Authority Scaling",
      desc: "Injecting authority signals to stabilize your presence in the local index.",
      icon: ShieldCheck,
    },
    {
      title: "Precision Intent Targeting",
      desc: "Capturing high-intent regional traffic through spectral analysis.",
      icon: Target,
    },
    {
      title: "Spectral SEO Audit",
      desc: "A deep-spectrum analysis of your current architectural gaps.",
      icon: BarChart3,
    },
    {
      title: "Reputation Sync Protocol",
      desc: "Automated synchronization of brand sentiment across all market nodes.",
      icon: Zap,
    },
    {
        title: "Intent Gap Modeling",
        desc: "Identifying invisible opportunities in the local search spectrum.",
        icon: MousePointer2,
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Our Architecture." 
        subtitle="Spectral services designed for elite regional dominance."
        breadcrumb="Services"
      />
      
      <section className="py-24 px-8 bg-surface">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service, i) => (
              <div key={i} className="group p-10 rounded-[3rem] bg-primary border border-surface/5 hover:border-accent/30 transition-all duration-500 shadow-xl">
                 <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-500">
                    <service.icon className="w-7 h-7 text-accent group-hover:text-primary transition-colors duration-500" />
                 </div>
                 <h3 className="text-2xl font-bold text-surface mb-4 tracking-tight">{service.title}</h3>
                 <p className="text-surface/40 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
         </div>
      </section>

      <Footer />
    </div>
  );
}
