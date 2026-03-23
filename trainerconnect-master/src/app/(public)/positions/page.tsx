import Link from 'next/link';
import { db } from "@/db";
import { positions } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export const metadata = {
  title: "Browse Training Mandates | TrainersConnect",
  description: "View open enterprise training requirements across various technologies.",
};

export default async function PositionsPage() {
  const allPositions = await db.select().from(positions).where(eq(positions.status, 'open')).orderBy(desc(positions.createdAt));
  
  return (
    <div className="bg-background min-h-screen py-10 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-2">Open Mandates</h1>
          <p className="text-on-surface-variant text-sm font-medium">Explore active corporate training requirements and apply directly.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white border-2 border-outline p-6 sticky top-24">
              <h3 className="font-bold uppercase tracking-widest text-xs mb-6 pb-4 border-b border-outline">Filters</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block mb-3">Training Mode</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary border-2 border-outline rounded-none" />
                      <span className="text-sm font-medium text-foreground">Online</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary border-2 border-outline rounded-none" />
                      <span className="text-sm font-medium text-foreground">Offline</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block mb-2">Budget Range (₹)</label>
                  <select className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors">
                    <option>Any Budget</option>
                    <option>0 - 5k / day</option>
                    <option>5k - 10k / day</option>
                    <option>10k+ / day</option>
                  </select>
                </div>

                <button className="w-full bg-foreground text-white border-2 border-foreground py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-primary transition-colors shadow-[4px_4px_0px_#0f172a] hover:shadow-[2px_2px_0px_#0f46bd]">
                  Apply Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Results List */}
          <div className="flex-1 space-y-4">
            {/* Search Bar */}
            <div className="bg-white border-2 border-outline flex items-center focus-within:border-primary focus-within:shadow-solid transition-all p-1">
              <span className="material-symbols-outlined text-outline px-4">search</span>
              <input 
                type="text" 
                placeholder="Search by topic, e.g., 'React', 'Leadership'..." 
                className="w-full bg-transparent border-none p-3 text-sm focus:ring-0 outline-none"
              />
              <button className="bg-primary text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hidden sm:block">
                Search
              </button>
            </div>

            {/* Position Cards (Live Data) */}
            <div className="space-y-4 mt-8">
              {allPositions.length === 0 ? (
                <div className="bg-white border-2 border-outline p-10 text-center text-on-surface-variant font-medium">
                  No open mandates found. Try clearing your filters or check back later!
                </div>
              ) : null}

              {allPositions.map((pos: any) => (
                <Link href={`/positions/${pos.slug || pos.id}`} key={pos.id} className="block bg-white border-2 border-outline p-6 lg:p-8 hover:border-primary hover:shadow-solid transition-all group">
                  <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-primary text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">{pos.mode}</span>
                        <span className="text-on-surface-variant text-[11px] font-bold">{pos.city || "Remote"}</span>
                      </div>
                      <h2 className="text-xl lg:text-2xl font-black text-foreground uppercase tracking-tight group-hover:text-primary transition-colors">{pos.title}</h2>
                      <p className="text-sm font-medium text-on-surface-variant mt-1 line-clamp-2 leading-relaxed">{pos.recruiterNote}</p>
                    </div>
                    <div className="text-left md:text-right flex-shrink-0 bg-slate-50 p-4 border border-outline h-fit">
                       <span className="block text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-1">Budget</span>
                       <span className="block text-2xl font-black text-foreground">
                          {pos.budgetMax ? `₹${pos.budgetMax.toLocaleString()}` : 'Negotiable'}
                          {pos.budgetMax && <span className="text-sm font-medium text-on-surface-variant">/day</span>}
                       </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-on-surface-variant pt-5 border-t border-slate-100">
                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-lg">calendar_today</span> Starts: {pos.startDate ? new Date(pos.startDate).toLocaleDateString() : 'ASAP'}</span>
                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-lg">schedule</span> {pos.duration || 'Not specified'}</span>
                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-lg">groups</span> {pos.targetAudience || 'Corporate'}</span>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="text-center pt-8">
              <button className="border-2 border-outline bg-white text-foreground px-8 py-4 font-bold uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-all">
                Load More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
