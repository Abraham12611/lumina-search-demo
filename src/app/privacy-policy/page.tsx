import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Privacy Protocol." 
        subtitle="Our commitment to the integrity of your architectural data."
        breadcrumb="Privacy"
      />
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <h2 className="text-2xl font-bold">1. Spectral Data Integrity</h2>
            <p className="opacity-60 leading-relaxed">
              We collect data necessary only for the initialization and maintenance of your regional dominance protocol. This includes architectural market nodes, authority frequencies, and intent gap measurements.
            </p>
            <h2 className="text-2xl font-bold">2. Information Security</h2>
            <p className="opacity-60 leading-relaxed">
              Your enterprise metadata is protected behind the same spectral safeguards we use to stabilize the local index. We never sell your data to third-party market actors.
            </p>
         </div>
      </section>
      <Footer />
    </div>
  );
}
