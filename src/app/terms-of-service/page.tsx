import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Terms of Protocol." 
        subtitle="Governing the architectural dominance of regional search."
        breadcrumb="Terms"
      />
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <h2 className="text-2xl font-bold">1. Acceptance of Protocol</h2>
            <p className="opacity-60 leading-relaxed">
              By initializing the Lumina Search protocol, you agree to abide by our architectural standards for regional authority scaling and market node stability.
            </p>
            <h2 className="text-2xl font-bold">2. Authority Limitations</h2>
            <p className="opacity-60 leading-relaxed">
              Lumina Search provides the architecture for dominance, but the ultimate stabilization of the local index depends on the continuous integrity of your brand's regional offerings.
            </p>
         </div>
      </section>
      <Footer />
    </div>
  );
}
