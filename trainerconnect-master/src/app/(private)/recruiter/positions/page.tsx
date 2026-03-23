import Link from 'next/link';
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { positions, recruiterProfiles } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const metadata = { title: "Manage Mandates | TrainersConnect" };

export default async function ManagePositionsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const recruiter = await db.query.recruiterProfiles.findFirst({
    where: eq(recruiterProfiles.userId, session.user.id),
  });

  if (!recruiter) return null;

  const recruiterPositions = await db.query.positions.findMany({
    where: eq(positions.recruiterId, recruiter.id),
    with: {
      applications: {
        columns: { id: true }
      }
    },
    orderBy: [desc(positions.createdAt)]
  });
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground mb-2">My Mandates</h1>
            <p className="text-on-surface-variant font-medium">Manage your active requirements and track application metrics.</p>
         </div>
         <Link href="/recruiter/positions/new" className="bg-primary text-white border-2 border-foreground px-6 py-3 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0f172a] transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">add_circle</span> Post New Mandate
         </Link>
      </div>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f172a]">
         <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b-4 border-foreground bg-slate-50 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
            <div className="col-span-4 lg:col-span-5">Mandate</div>
            <div className="col-span-3">Status & Budget</div>
            <div className="col-span-3 lg:col-span-2">Candidate Pipeline</div>
            <div className="col-span-2 text-right">Action</div>
         </div>
         
         {recruiterPositions.length === 0 && (
           <div className="p-10 text-center font-medium text-on-surface-variant">
             You haven't posted any mandates yet.
           </div>
         )}
         {recruiterPositions.map(pos => (
            <div key={pos.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 border-b-2 border-outline last:border-b-0 items-center hover:bg-slate-50 transition-colors">
               <div className="col-span-4 lg:col-span-5">
                  <h3 className="font-black text-base uppercase tracking-tight mb-2 leading-tight">{pos.title}</h3>
                  <p className="text-xs font-bold text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Posted {new Date(pos.createdAt).toLocaleDateString()}</p>
               </div>
               <div className="col-span-3 py-2 md:py-0">
                  <span className={`${pos.status === 'open' ? 'bg-[#f0f9ff] text-sky-700 border-sky-700' : 'bg-slate-100 text-slate-700 border-slate-400'} border-2 font-black px-3 py-1 text-[10px] uppercase tracking-widest inline-flex items-center gap-1.5 mb-2 shadow-[2px_2px_0px_currentColor]`}>
                     {pos.status}
                  </span>
                  <p className="text-xs font-bold text-foreground">{pos.budgetMax ? `₹${pos.budgetMax.toLocaleString()}/day Max` : 'Negotiable'}</p>
               </div>
               <div className="col-span-3 lg:col-span-2 text-xs font-bold text-foreground py-1 md:py-0">
                  <Link href={`/recruiter/positions/${pos.id}/applications`} className="flex items-center gap-2 text-primary hover:text-foreground transition-colors group">
                     <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">groups</span> 
                     <span className="underline decoration-2 underline-offset-4">{pos.applications.length} Applied</span>
                  </Link>
               </div>
               <div className="col-span-2 md:text-right">
                  <Link href={`/positions/${pos.slug || pos.id}`} target="_blank" className="text-center inline-block border-2 border-foreground bg-white text-foreground px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-foreground hover:text-white transition-colors shadow-[2px_2px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none w-full md:w-auto">View Details</Link>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}
