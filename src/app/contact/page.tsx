import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Mail, MessageCircle, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Initialize Audit." 
        subtitle="Illuminate your regional strategy with a spectral audit."
        breadcrumb="Contact"
      />
      
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-24">
            {/* Info */}
            <div className="flex-1 flex flex-col gap-12">
               <div className="flex flex-col gap-4">
                  <h2 className="text-4xl md:text-6xl font-playfair italic">Get in touch.</h2>
                  <p className="text-lg opacity-60">Our spectral analysts are ready to review your market position.</p>
               </div>

               <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-6 group">
                     <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all shadow-xl">
                        <Mail className="w-5 h-5" />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Email Protocol</span>
                        <span className="text-lg font-medium">audit@luminasearch.com</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                     <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all shadow-xl">
                        <MessageCircle className="w-5 h-5" />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Live Channel</span>
                        <span className="text-lg font-medium">+1 (888) LUMINA-0</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                     <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all shadow-xl">
                        <MapPin className="w-5 h-5" />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Base Node</span>
                        <span className="text-lg font-medium">700 Architectural Way, Austin, TX</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Form */}
            <div className="flex-[1.5] bg-primary p-12 md:p-16 rounded-[4rem] text-surface shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px] -mr-32 -mt-32" />
               
               <form className="relative z-10 flex flex-col gap-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-2">Enterprise Name</label>
                        <input 
                           type="text" 
                           placeholder="Vandelay Industries" 
                           className="bg-surface/5 border border-surface/10 rounded-2xl p-4 text-surface focus:border-accent outline-none transition-all"
                        />
                     </div>
                     <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-2">Contact Officer</label>
                        <input 
                           type="text" 
                           placeholder="Art Vandelay" 
                           className="bg-surface/5 border border-surface/10 rounded-2xl p-4 text-surface focus:border-accent outline-none transition-all"
                        />
                     </div>
                  </div>

                  <div className="flex flex-col gap-2">
                     <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-2">Current Domain</label>
                     <input 
                        type="url" 
                        placeholder="https://vandelay.com" 
                        className="bg-surface/5 border border-surface/10 rounded-2xl p-4 text-surface focus:border-accent outline-none transition-all"
                     />
                  </div>

                  <div className="flex flex-col gap-2">
                     <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-2">Strategic Requirement</label>
                     <textarea 
                        rows={4}
                        placeholder="Describe your regional dominance objectives..." 
                        className="bg-surface/5 border border-surface/10 rounded-2xl p-4 text-surface focus:border-accent outline-none transition-all resize-none"
                     />
                  </div>

                  <button 
                     type="submit"
                     className="magnetic-button w-full bg-accent text-primary p-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-accent/20"
                  >
                     <Send className="w-4 h-4" />
                     Broadcast Protocol
                  </button>
               </form>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
