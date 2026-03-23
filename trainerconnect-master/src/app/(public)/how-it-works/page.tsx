import Link from "next/link";

export const metadata = {
  title: "How It Works | TrainersConnect",
  description: "Learn how TrainersConnect matches elite trainers with enterprise L&D mandates.",
};

export default function HowItWorksPage() {
  return (
    <div className="bg-background min-h-screen pt-12 pb-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-outline shadow-outline-solid mb-6">
             <span className="material-symbols-outlined text-primary text-sm">info</span>
             <span className="text-[10px] font-bold tracking-widest uppercase text-foreground">The Process</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-foreground mb-6">Built For Seamless <br/><span className="text-primary underline decoration-8 underline-offset-4">Execution.</span></h1>
          <p className="text-lg text-on-surface-variant font-medium max-w-2xl mx-auto">
            We've engineered a platform that eliminates the traditional friction points of corporate training procurement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* L&D Workflow */}
          <div className="bg-white border-2 border-foreground shadow-[8px_8px_0px_#0f172a] p-8 md:p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <span className="material-symbols-outlined text-9xl">domain_add</span>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-10 border-b-4 border-foreground pb-4 inline-block">For L&D Teams</h2>
            
            <div className="space-y-8 relative z-10">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#0f172a]">1</div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Post Your Mandate</h3>
                  <p className="text-on-surface-variant text-sm font-medium leading-relaxed">Provide detailed requirements, technical stacks, audience size, and budget parameters. Your mandate goes live instantly to matched professionals.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#0f172a]">2</div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Review Vetted Applications</h3>
                  <p className="text-on-surface-variant text-sm font-medium leading-relaxed">Receive structured proposals from trainers whose verified skills exactly match your technology stack and experience requirements.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-primary text-white flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#0f172a]">3</div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Engage & Deploy</h3>
                  <p className="text-on-surface-variant text-sm font-medium leading-relaxed">Communicate directly via our messaging hub, finalize terms, and execute your training intervention seamlessly.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-outline text-center relative z-10">
              <Link href="/login" className="inline-block bg-foreground text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary hover:shadow-solid transition-all">
                Post Requirement
              </Link>
            </div>
          </div>

          {/* Trainer Workflow */}
          <div className="bg-foreground text-white border-2 border-foreground shadow-[8px_8px_0px_#0f46bd] p-8 md:p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-9xl text-primary">school</span>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-10 border-b-4 border-primary pb-4 inline-block">For Trainers</h2>
            
            <div className="space-y-8 relative z-10">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary text-white flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#ffffff]">1</div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2 text-white">Build Professional Profile</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">Detail your technical competencies, methodologies, past enterprise clients, and certifications to stand out to decision-makers.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary text-white flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#ffffff]">2</div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2 text-white">Find High-Value Mandates</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">Browse authenticated training requirements posted directly by corporate L&D teams, filtering by technology, budget, and format.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary text-white flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#ffffff]">3</div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2 text-white">Apply & Deliver</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">Submit tailored applications, negotiate directly with the client, and secure high-paying engagements without middleman commissions.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-700 text-center relative z-10">
              <Link href="/signup" className="inline-block bg-primary text-white border-2 border-primary px-8 py-4 font-bold uppercase tracking-widest text-sm shadow-[4px_4px_0px_#ffffff] hover:shadow-[2px_2px_0px_#ffffff] hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                Join Network
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
