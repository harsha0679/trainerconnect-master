import Link from "next/link";
import { db } from "@/db";
import { positions } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export const revalidate = 3600; // ISR revalidation 

export default async function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-background pt-20 pb-24 px-6 overflow-hidden relative border-b-2 border-outline">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-outline shadow-outline-solid mb-8 transition-transform hover:-translate-y-1">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-foreground">India's Premier Training Network</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-foreground uppercase tracking-tighter leading-[0.9] mb-6">
              Precision <span className="text-primary block">Training</span> <span className="text-secondary block">Deployments.</span>
            </h1>
            <p className="text-lg text-on-surface-variant font-medium mb-10 max-w-md leading-relaxed">
              We connect enterprise L&D teams with verified, elite training professionals across India. No more endless searching.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/login" className="bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-widest text-sm shadow-solid shadow-solid-hover">
                Hire a Trainer
              </Link>
              <Link href="/positions" className="bg-white text-foreground border-2 border-foreground px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-slate-50 transition-colors shadow-[4px_4px_0px_#0f172a] hover:shadow-[2px_2px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                Find Mandates
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="w-full aspect-square md:aspect-video lg:aspect-square border-4 border-foreground bg-white shadow-[12px_12px_0px_#0f172a] blueprint-grid p-8 flex flex-col justify-between group">
              <div className="w-full flex justify-between items-start">
                <div className="w-32 h-4 bg-primary"></div>
                <div className="w-16 h-16 border-4 border-foreground bg-secondary flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform duration-300 shadow-[4px_4px_0px_#0f172a]">
                  <span className="material-symbols-outlined text-white text-3xl">bolt</span>
                </div>
              </div>
              <div className="space-y-4 w-full">
                <div className="w-[85%] h-12 bg-foreground transform -translate-x-2"></div>
                <div className="w-[60%] h-12 bg-secondary transform translate-x-4"></div>
                <div className="w-[40%] h-12 bg-outline transform -translate-x-1"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b-2 border-outline bg-white py-12 px-6 overflow-hidden">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant whitespace-nowrap">Trusted by Enterprise L&D Leaders</p>
          <div className="flex gap-12 overflow-x-auto opacity-40 w-full md:w-auto grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-black text-2xl tracking-tighter uppercase flex items-center gap-1"><span className="material-symbols-outlined text-3xl">corporate_fare</span> ACME CORP</div>
            <div className="font-black text-2xl tracking-tighter uppercase flex items-center gap-1"><span className="material-symbols-outlined text-3xl">domain</span> GLOBEX</div>
            <div className="font-black text-2xl tracking-tighter uppercase flex items-center gap-1"><span className="material-symbols-outlined text-3xl">business</span> INITECH</div>
            <div className="font-black text-2xl tracking-tighter uppercase flex items-center gap-1"><span className="material-symbols-outlined text-3xl">storefront</span> SOYLENT</div>
          </div>
        </div>
      </section>

      {/* Dual Value Prop Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-foreground mb-4">A Network Built for <span className="text-primary underline decoration-8 underline-offset-4">Execution</span></h2>
            <p className="text-on-surface-variant font-medium max-w-2xl mx-auto">We've eliminated the friction in discovering, vetting, and deploying technical and behavioral trainers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* L&D Team Card */}
            <div className="bg-white border-2 border-outline p-10 hover:border-primary transition-colors flex flex-col h-full group">
              <div className="w-16 h-16 bg-background border-2 border-outline flex items-center justify-center mb-8 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-colors">
                 <span className="material-symbols-outlined text-3xl">domain_add</span>
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">For L&D Teams</h3>
              <p className="text-on-surface-variant font-medium flex-1 mb-8 leading-relaxed">
                Post detailed mandates. Receive curated applications from verified experts. Shortlist, interview, and deploy faster than traditional agencies.
              </p>
              <ul className="space-y-3 mb-10">
                <li className="flex items-center gap-3 text-sm font-bold"><span className="material-symbols-outlined text-secondary">check_circle</span> Zero Posting Fees</li>
                <li className="flex items-center gap-3 text-sm font-bold"><span className="material-symbols-outlined text-secondary">check_circle</span> Verified Profiles Only</li>
                <li className="flex items-center gap-3 text-sm font-bold"><span className="material-symbols-outlined text-secondary">check_circle</span> Direct Communication</li>
              </ul>
              <Link href="/login" className="mt-auto w-full text-center border-2 border-foreground bg-white text-foreground py-3 font-bold uppercase tracking-widest text-sm hover:bg-foreground hover:text-white transition-colors">
                Start Hiring
              </Link>
            </div>

            {/* Trainers Card */}
            <div className="bg-foreground text-white border-2 border-foreground p-10 flex flex-col h-full relative overflow-hidden group hover:shadow-[8px_8px_0px_#0f46bd] transition-shadow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full -z-0 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-16 h-16 bg-[#1e293b] border-2 border-slate-700 flex items-center justify-center mb-8 relative z-10">
                 <span className="material-symbols-outlined text-secondary text-3xl">school</span>
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4 relative z-10">For Trainers</h3>
              <p className="text-slate-400 font-medium flex-1 mb-8 leading-relaxed relative z-10">
                Stop chasing leads. Create a comprehensive professional profile, browse active high-value mandates, and apply directly to decision-makers.
              </p>
              <ul className="space-y-3 mb-10 relative z-10">
                <li className="flex items-center gap-3 text-sm font-bold"><span className="material-symbols-outlined text-primary">check_circle</span> Direct Enterprise Access</li>
                <li className="flex items-center gap-3 text-sm font-bold"><span className="material-symbols-outlined text-primary">check_circle</span> Transparent Budgets</li>
                <li className="flex items-center gap-3 text-sm font-bold"><span className="material-symbols-outlined text-primary">check_circle</span> Profile Analytics</li>
              </ul>
              <Link href="/signup" className="mt-auto w-full text-center bg-primary text-white py-3 font-bold uppercase tracking-widest text-sm shadow-[4px_4px_0px_#ffffff] hover:shadow-[2px_2px_0px_#ffffff] hover:translate-x-[2px] hover:translate-y-[2px] transition-all relative z-10">
                Join Network
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary py-24 px-6 border-y-4 border-foreground relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-20"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6 leading-[0.9]">Ready to Upgrade your Training Engine?</h2>
          <p className="text-primary-foreground/80 text-xl font-medium mb-10 max-w-2xl mx-auto">
            Join thousands of professionals already using TrainersConnect to build and deliver world-class learning experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <Link href="/signup" className="bg-white text-foreground border-4 border-foreground px-10 py-5 font-black uppercase tracking-widest text-sm hover:skew-x-[-2deg] transition-transform shadow-[6px_6px_0px_#0f172a]">
                Get Started Now
              </Link>
          </div>
        </div>
      </section>
    </>
  );
}
