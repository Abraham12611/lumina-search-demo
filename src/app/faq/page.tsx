import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

export default function FAQPage() {
  const faqs = [
    {
      q: "What is Spectral SEO?",
      a: "Spectral SEO is our proprietary methodology for identifying and architecting the 'invisible' authority gaps in local search indices. Unlike traditional SEO which focuses on keywords, spectral SEO focuses on authority stability within market nodes."
    },
    {
      q: "How long until I see regional dominance?",
      a: "While every market node is unique, most elite enterprises see a significant stabilization of authority signals within 90 to 120 days of protocol initialization."
    },
    {
      q: "Do you specialize in dental practices?",
      a: "Yes. Our protocol has been specifically calibrated for the high-authority requirements of the regional dental and medical sectors."
    },
    {
      q: "What is a 'Spectral Audit'?",
      a: "A comprehensive diagnostic of your brand's current authority frequency across the regional search spectrum. It's the first step in our architectural protocol."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Protocol FAQ." 
        subtitle="Clarifying the architecture of regional dominance."
        breadcrumb="FAQ"
      />
      
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-4xl mx-auto flex flex-col gap-12">
            {faqs.map((faq, i) => (
              <div key={i} className="flex flex-col gap-4 border-b border-primary/5 pb-12">
                 <h3 className="text-2xl font-bold tracking-tight text-primary">{faq.q}</h3>
                 <p className="text-lg opacity-60 leading-relaxed">{faq.a}</p>
              </div>
            ))}
         </div>
      </section>

      <Footer />
    </div>
  );
}
