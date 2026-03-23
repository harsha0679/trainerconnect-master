import Link from 'next/link';
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Browse Trainers | TrainersConnect",
  description: "Discover top verified corporate trainers in India.",
};

export default async function TrainersPage() {
  const allTrainers = await db.query.users.findMany({
    where: eq(users.role, 'trainer'),
    with: {
      trainerProfile: {
        with: {
          skills: true
        }
      }
    },
    orderBy: [desc(users.createdAt)]
  });

  return (
    <div className="bg-background min-h-screen py-10 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-black uppercase tracking-tight text-foreground mb-2">Trainer Index</h1>
          <p className="text-on-surface-variant font-medium">Discover elite training professionals mapped to your enterprise stack.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white border-4 border-foreground shadow-[4px_4px_0px_#E2E8F0] p-6 sticky top-24">
              <h3 className="font-black uppercase tracking-widest text-xs mb-6 pb-4 border-b border-outline">Refine Search</h3>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-foreground block mb-3">Topic Expertise</label>
                  <select className="w-full border-2 border-outline bg-background p-3 text-sm font-medium focus:border-primary focus:ring-0 outline-none transition-colors">
                    <option>All Topics</option>
                    <option>Software Engineering</option>
                    <option>Leadership & Comm.</option>
                    <option>Data Science & AI</option>
                  </select>
                </div>
                <button className="w-full bg-foreground text-white border-2 border-foreground py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-primary transition-colors shadow-[2px_2px_0px_#0f172a]">
                  Apply Filters
                </button>
              </div>
            </div>
          </aside>

          <div className="flex-1 space-y-4">
            <div className="bg-white border-4 border-foreground shadow-[4px_4px_0px_#E2E8F0] flex items-center focus-within:border-primary transition-colors p-2 text-foreground">
              <span className="material-symbols-outlined px-3">search</span>
              <input 
                type="text" 
                placeholder="Search by skill, name, or city..." 
                className="w-full bg-transparent border-none p-3 text-sm font-bold focus:ring-0 outline-none placeholder:font-medium placeholder:text-on-surface-variant/60"
              />
              <button className="bg-primary text-white border-2 border-foreground px-6 py-3 font-black uppercase tracking-widest text-xs hidden sm:block shadow-[2px_2px_0px_#0f172a] hover:bg-white hover:text-foreground">
                Find
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {allTrainers.length === 0 ? (
                <div className="md:col-span-2 bg-white border-4 border-outline p-10 text-center text-on-surface-variant font-medium">
                  We couldn't find any trainers matching your criteria. Try adjusting your search filters!
                </div>
              ) : null}

              {allTrainers.map((t: any) => {
                const parsedSkills: string[] = (t.trainerProfile?.skills || []).map((s: any) => s.skill || s);

                return (
                  <Link href={`/trainers/${t.trainerProfile?.slug || t.id}`} key={t.id} className="bg-white border-2 border-outline p-6 hover:shadow-[4px_4px_0px_#0f46bd] hover:border-primary transition-all group flex flex-col h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-slate-200 border-2 border-foreground flex items-center justify-center rounded-full flex-shrink-0 overflow-hidden text-2xl font-black text-primary">
                        {t.name?.charAt(0) || 'T'}
                      </div>
                      <div>
                         <h2 className="text-xl font-black uppercase tracking-tight text-foreground group-hover:text-primary transition-colors leading-none mb-2">{t.name}</h2>
                         <p className="text-secondary font-bold text-xs uppercase tracking-widest">Corporate Trainer</p>
                      </div>
                    </div>
                    
                    <p className="text-sm font-medium text-on-surface-variant flex-1 mb-6 line-clamp-2 leading-relaxed">
                      {t.trainerProfile?.summary || "Experienced technical trainer specializing in IT modules and corporate capability building."}
                    </p>

                    {parsedSkills.length > 0 && (
                      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-5 text-sm font-bold text-foreground">
                         {parsedSkills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="bg-background border border-outline px-2 py-1">{skill}</span>
                         ))}
                         {parsedSkills.length > 3 && <span className="bg-background border border-outline px-2 py-1">+{parsedSkills.length - 3}</span>}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
            
            <div className="text-center pt-8">
              <button className="border-4 border-foreground bg-white text-foreground px-8 py-4 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_#0f172a] hover:border-primary hover:text-primary hover:shadow-[2px_2px_0px_#0f46bd] hover:translate-x-[2px] transition-all">
                Load More Profiles
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
