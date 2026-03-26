import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      title: "The Spectral Edge: Why Traditional SEO Fails Modern Dental Practices.",
      excerpt: "Uncovering the architectural gaps in local dental search and how to stabilize your clinic's authority.",
      date: "MAR 24, 2026",
      category: "DENTAL PROTOCOL"
    },
    {
      title: "Architecting Local Authority: A Protocol for Multi-Clinic Dominance.",
      excerpt: "How to scale your dental brand across multiple regional nodes without diluting authority signals.",
      date: "MAR 18, 2026",
      category: "STRATEGY"
    },
    {
      title: "Precision Patient Intent: Beyond the 'Dentist Near Me' Keyword.",
      excerpt: "Using spectral analysis to capture high-value patient intent before the first search is even completed.",
      date: "MAR 12, 2026",
      category: "ANALYSIS"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader 
        title="Spectral Insights." 
        subtitle="Architectural intelligence for the evolving regional search landscape."
        breadcrumb="Blog"
      />
      
      <section className="py-24 px-8 bg-surface text-text-dark">
         <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col gap-16">
               {posts.map((post, i) => (
                 <Link 
                   key={i} 
                   href={`/blog/${i}`} 
                   className="group flex flex-col md:flex-row justify-between items-start md:items-center py-12 border-b border-primary/5 hover:bg-primary/2 transition-all px-4 -mx-4 rounded-3xl"
                 >
                    <div className="flex flex-col gap-6 max-w-3xl">
                       <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest opacity-40">
                          <span>{post.date}</span>
                          <div className="w-1 h-1 rounded-full bg-accent" />
                          <span className="text-accent">{post.category}</span>
                       </div>
                       <h2 className="text-3xl md:text-5xl font-playfair italic leading-tight group-hover:text-accent transition-colors">
                         {post.title}
                       </h2>
                       <p className="text-lg opacity-60 line-clamp-2">{post.excerpt}</p>
                    </div>
                    <div className="mt-8 md:mt-0 w-16 h-16 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-surface transition-all">
                       <ArrowUpRight className="w-6 h-6" />
                    </div>
                 </Link>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
