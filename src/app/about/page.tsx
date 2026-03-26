import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Our Manifesto." 
        subtitle="Architecting dominance for elite regional enterprises."
        breadcrumb="About"
      />
      
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-7xl mx-auto flex flex-col gap-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               <div className="flex flex-col gap-8">
                  <h2 className="text-4xl md:text-6xl font-playfair italic">Lumina Search is not an agency; it's a protocol.</h2>
                  <p className="text-lg leading-relaxed opacity-70">
                    We believe that the regional digital landscape is comprised of architectural market nodes. To dominate, one must not simply participate in search; one must stabilize their authority within the invisible index structures.
                  </p>
                  <p className="text-lg leading-relaxed opacity-70">
                    Our team of spectral analysts and architectural engineers work at the intersection of psychology and algorithm to ensure your enterprise becomes the inevitable choice in your market.
                  </p>
               </div>
               <div className="h-[600px] w-full bg-primary rounded-[4rem] overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2670&auto=format&fit=crop" 
                    alt="Lumina HQ" 
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-24 border-t border-primary/5">
                {[
                  { label: "Founded", value: "MMXIX" },
                  { label: "Regional Nodes", value: "240+" },
                  { label: "Authority Score", value: "98.2" }
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col gap-2">
                     <span className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40">{stat.label}</span>
                     <span className="text-6xl font-playfair italic text-accent">{stat.value}</span>
                  </div>
                ))}
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
