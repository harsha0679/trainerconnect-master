import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { trainerProfiles, applications, positions, savedPositions } from "@/db/schema";
import { eq, desc, count } from "drizzle-orm";

export const metadata = { title: "Trainer Dashboard | TrainersConnect" };

export default async function TrainerDashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const trainer = await db.query.trainerProfiles.findFirst({
    where: eq(trainerProfiles.userId, session.user.id),
  });
  if (!trainer) return null;

  // Stats
  const trainerApps = await db.query.applications.findMany({
    where: eq(applications.trainerId, trainer.id),
    with: {
      position: { with: { recruiter: true } }
    },
    orderBy: [desc(applications.createdAt)]
  });

  const savedCount = await db.select({ value: count() }).from(savedPositions).where(eq(savedPositions.trainerId, trainer.id));
  const savedMandates = savedCount[0]?.value || 0;

  // Recent open positions for recommendations
  const recentPositions = await db.query.positions.findMany({
    where: eq(positions.status, 'open'),
    with: { recruiter: true },
    orderBy: [desc(positions.createdAt)],
    limit: 3
  });

  const activeApps = trainerApps.length;
  const recentApps = trainerApps.slice(0, 2);

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground mb-2">Trainer Dashboard</h1>
            <p className="text-on-surface-variant font-medium">Welcome back, {session.user.name?.split(' ')[0] || 'Trainer'}. Here's what's happening today.</p>
         </div>
         <Link href="/trainer/profile/edit" className="bg-primary text-white border-2 border-foreground px-6 py-3 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0f172a] transition-all">
            Update Profile
         </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
         <div className="bg-white border-4 border-foreground p-8 shadow-[8px_8px_0px_#0f172a] flex flex-col">
            <div className="flex justify-between items-start mb-6">
               <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Active Applications</span>
               <span className="material-symbols-outlined text-primary text-3xl">assignment</span>
            </div>
            <span className="text-5xl font-black text-foreground mb-6">{activeApps}</span>
            <Link href="/trainer/applications" className="text-xs font-bold text-primary hover:underline uppercase tracking-widest mt-auto border-t-2 border-outline pt-4 inline-block w-full">View All &rarr;</Link>
         </div>
         <div className="bg-white border-4 border-foreground p-8 shadow-[8px_8px_0px_#0F766E] flex flex-col">
            <div className="flex justify-between items-start mb-6">
               <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Saved Mandates</span>
               <span className="material-symbols-outlined text-secondary text-3xl">bookmark</span>
            </div>
            <span className="text-5xl font-black text-foreground mb-6">{savedMandates}</span>
            <Link href="/trainer/saved" className="text-xs font-bold text-secondary hover:underline uppercase tracking-widest mt-auto border-t-2 border-outline pt-4 inline-block w-full">View All &rarr;</Link>
         </div>
         <div className="bg-white border-4 border-foreground p-8 shadow-[8px_8px_0px_#0f46bd] flex flex-col">
            <div className="flex justify-between items-start mb-6">
               <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Shortlisted</span>
               <span className="material-symbols-outlined text-primary text-3xl">task_alt</span>
            </div>
            <span className="text-5xl font-black text-foreground mb-6">{trainerApps.filter(a => a.status === 'shortlisted').length}</span>
            <span className="text-xs font-bold text-primary uppercase tracking-widest mt-auto border-t-2 border-outline pt-4 block w-full">Across all mandates</span>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
         <div>
            <div className="flex justify-between items-end mb-6 pb-4 border-b-4 border-foreground">
               <h2 className="text-xl font-black uppercase tracking-tight text-foreground">Recent Applications</h2>
               <Link href="/trainer/applications" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
               {recentApps.length === 0 && (
                  <p className="text-sm font-medium text-on-surface-variant p-6 text-center bg-white border-2 border-outline">No applications yet. Browse mandates to get started.</p>
               )}
               {recentApps.map(app => (
                  <Link href={`/trainer/applications/${app.id}`} key={app.id} className="bg-white border-2 border-outline p-6 hover:border-primary transition-colors flex justify-between items-center group cursor-pointer">
                     <div>
                        <h4 className="font-black text-sm uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{app.position.title}</h4>
                        <p className="text-xs font-bold text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">corporate_fare</span> {app.position.recruiter?.orgName || 'Unknown'} • {new Date(app.createdAt).toLocaleDateString()}</p>
                     </div>
                     <span className={`${app.status === 'applied' ? 'bg-yellow-50 text-yellow-800 border-yellow-300' : app.status === 'shortlisted' ? 'bg-green-50 text-green-800 border-green-300' : 'bg-rose-50 text-rose-800 border-rose-300'} border px-3 py-1 text-[10px] font-black uppercase tracking-widest`}>{app.status}</span>
                  </Link>
               ))}
            </div>
         </div>

         <div>
            <div className="flex justify-between items-end mb-6 pb-4 border-b-4 border-foreground">
               <h2 className="text-xl font-black uppercase tracking-tight text-foreground">Recommended Mandates</h2>
               <Link href="/positions" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">Browse</Link>
            </div>
            <div className="space-y-4">
               {recentPositions.map(pos => (
                  <Link href={`/positions/${pos.slug || pos.id}`} key={pos.id} className="bg-white border-2 border-outline p-6 hover:border-foreground shadow-[4px_4px_0px_transparent] hover:shadow-[4px_4px_0px_#0f46bd] transition-all group flex justify-between items-center">
                     <div>
                        <h4 className="font-black text-sm uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{pos.title}</h4>
                        <p className="text-xs font-bold text-on-surface-variant flex items-center gap-1.5">
                           <span className="bg-outline text-foreground px-2 py-0.5 rounded-sm">{pos.budgetMin && pos.budgetMax ? `₹${(pos.budgetMin/1000).toFixed(0)}k-${(pos.budgetMax/1000).toFixed(0)}k/day` : 'Negotiable'}</span>
                           <span>{pos.mode || 'Flexible'}</span>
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
