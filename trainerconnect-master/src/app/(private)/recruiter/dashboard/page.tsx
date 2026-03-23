import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { recruiterProfiles, positions, applications } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const metadata = { title: "Recruiter Dashboard | TrainersConnect" };

export default async function RecruiterDashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const recruiter = await db.query.recruiterProfiles.findFirst({
    where: eq(recruiterProfiles.userId, session.user.id),
  });
  if (!recruiter) return null;

  const recruiterPositions = await db.query.positions.findMany({
    where: eq(positions.recruiterId, recruiter.id),
    with: { applications: { with: { trainer: { with: { user: true } } } } },
    orderBy: [desc(positions.createdAt)]
  });

  const totalMandates = recruiterPositions.length;
  const allApps = recruiterPositions.flatMap(p => p.applications);
  const pendingReviews = allApps.filter(a => a.status === 'applied').length;
  const shortlisted = allApps.filter(a => a.status === 'shortlisted').length;

  const recentPositions = recruiterPositions.slice(0, 2);
  const recentApps = allApps.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 3);

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground mb-2">Recruiter Hub</h1>
            <p className="text-on-surface-variant font-medium">Manage your enterprise training mandates and trainer pipeline.</p>
         </div>
         <Link href="/recruiter/positions/new" className="bg-primary text-white border-2 border-foreground px-6 py-3 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0f172a] transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">add_circle</span> Post Mandate
         </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
         <div className="bg-white border-4 border-foreground p-8 shadow-[8px_8px_0px_#0f172a] flex flex-col">
            <div className="flex justify-between items-start mb-6">
               <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Active Mandates</span>
               <span className="material-symbols-outlined text-primary text-3xl">campaign</span>
            </div>
            <span className="text-5xl font-black text-foreground mb-6">{totalMandates}</span>
            <Link href="/recruiter/positions" className="text-xs font-bold text-primary hover:underline uppercase tracking-widest mt-auto border-t-2 border-outline pt-4 inline-block w-full">Manage Postings &rarr;</Link>
         </div>
         <div className="bg-white border-4 border-foreground p-8 shadow-[8px_8px_0px_#0F766E] flex flex-col">
            <div className="flex justify-between items-start mb-6">
               <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Pending Reviews</span>
               <span className="material-symbols-outlined text-secondary text-3xl">how_to_reg</span>
            </div>
            <span className="text-5xl font-black text-foreground mb-6">{pendingReviews}</span>
            <Link href="/recruiter/positions" className="text-xs font-bold text-secondary hover:underline uppercase tracking-widest mt-auto border-t-2 border-outline pt-4 inline-block w-full">Review Pipeline &rarr;</Link>
         </div>
         <div className="bg-white border-4 border-foreground p-8 shadow-[8px_8px_0px_#0f46bd] flex flex-col">
            <div className="flex justify-between items-start mb-6">
               <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Shortlisted Trainers</span>
               <span className="material-symbols-outlined text-primary text-3xl">handshake</span>
            </div>
            <span className="text-5xl font-black text-foreground mb-6">{shortlisted}</span>
            <span className="text-xs font-bold text-primary uppercase tracking-widest mt-auto border-t-2 border-outline pt-4 block w-full">Across all mandates</span>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
         {/* Live Postings */}
         <div>
            <div className="flex justify-between items-end mb-6 pb-4 border-b-4 border-foreground">
               <h2 className="text-xl font-black uppercase tracking-tight text-foreground">Live Postings</h2>
               <Link href="/recruiter/positions" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
               {recentPositions.length === 0 && (
                  <p className="text-sm font-medium text-on-surface-variant p-6 text-center bg-white border-2 border-outline">No mandates yet. Post your first one to start finding trainers.</p>
               )}
               {recentPositions.map(pos => (
                  <Link href={`/recruiter/positions/${pos.id}/applications`} key={pos.id} className="bg-white border-2 border-outline p-6 hover:border-primary transition-colors flex justify-between items-center group cursor-pointer">
                     <div>
                        <h4 className="font-black text-sm uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{pos.title}</h4>
                        <p className="text-xs font-bold text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">groups</span> {pos.applications.length} Application{pos.applications.length !== 1 ? 's' : ''}</p>
                     </div>
                     <span className={`${pos.status === 'open' ? 'bg-primary/10 text-primary border-primary' : 'bg-outline/50 text-on-surface-variant border-outline'} border px-3 py-1 text-[10px] font-black uppercase tracking-widest`}>{pos.status}</span>
                  </Link>
               ))}
            </div>
         </div>

         {/* Latest Applications */}
         <div>
            <div className="flex justify-between items-end mb-6 pb-4 border-b-4 border-foreground">
               <h2 className="text-xl font-black uppercase tracking-tight text-foreground">Recent Applications</h2>
            </div>
            <div className="space-y-4">
               {recentApps.length === 0 && (
                  <p className="text-sm font-medium text-on-surface-variant p-6 text-center bg-white border-2 border-outline">No applications received yet.</p>
               )}
               {recentApps.map(app => (
                  <Link href={`/recruiter/applications/${app.id}`} key={app.id} className="bg-white border-2 border-outline p-6 hover:border-foreground shadow-[4px_4px_0px_transparent] hover:shadow-[4px_4px_0px_#0f46bd] transition-all group flex justify-between items-center">
                     <div>
                        <h4 className="font-black text-sm uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{app.trainer.user?.name || 'Unknown'} <span className="text-on-surface-variant font-medium">(Trainer)</span></h4>
                        <p className="text-xs font-bold text-on-surface-variant flex items-center gap-1.5">
                           <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                        </p>
                     </div>
                     <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
                  </Link>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
