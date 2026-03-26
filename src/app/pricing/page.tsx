import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Pricing from "@/components/Pricing";

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Investment Architecture." 
        subtitle="Transparent protocols for regional dominance scaling."
        breadcrumb="Pricing"
      />
      <Pricing />
      <Footer />
    </div>
  );
}
