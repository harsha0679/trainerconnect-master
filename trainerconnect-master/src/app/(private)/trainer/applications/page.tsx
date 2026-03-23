import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { applications, trainerProfiles } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const metadata = { title: "My Applications | TrainersConnect" };

export default async function TrainerApplicationsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const trainer = await db.query.trainerProfiles.findFirst({
    where: eq(trainerProfiles.userId, session.user.id),
  });

  if (!trainer) return null;

  const trainerApplications = await db.query.applications.findMany({
    where: eq(applications.trainerId, trainer.id),
    with: {
       position: {
          with: { recruiter: true }
       }
    },
    orderBy: [desc(applications.createdAt)]
  });
  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground mb-2">My Applications</h1>
            <p className="text-on-surface-variant font-medium">Track your submitted proposals and interview statuses.</p>
         </div>
          <div className="flex gap-2">
            <button className="bg-foreground text-white border-4 border-foreground px-6 py-3 text-[10px] font-black uppercase tracking-widest">All ({trainerApplications.length})</button>
         </div>
      </div>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f172a]">
         <div className="hidden md:grid grid-cols-12 gap-4 p-6 border-b-4 border-foreground bg-slate-50 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
            <div className="col-span-5">Mandate</div>
            <div className="col-span-3">Status</div>
            <div className="col-span-2">Applied On</div>
            <div className="col-span-2 text-right">Action</div>
         </div>
         
         {trainerApplications.length === 0 && (
           <div className="p-10 text-center font-medium text-on-surface-variant border-t-2 border-outline mt-[-2px]">
             You haven't applied to any mandates yet.
           </div>
         )}
         
         {trainerApplications.map(app => (
            <div key={app.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 border-b-2 border-outline last:border-b-0 items-center hover:bg-slate-50 transition-colors">
               <div className="col-span-5">
                  <h3 className="font-black text-base uppercase tracking-tight mb-2 leading-tight">{app.position.title}</h3>
                  <p className="text-xs font-bold text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">corporate_fare</span> {app.position.recruiter?.orgName || 'Unknown Corp'}</p>
               </div>
               <div className="col-span-3 py-2 md:py-0">
                  <span className={`${app.status === 'applied' ? 'bg-[#fef9c3] text-yellow-800 border-yellow-400 shadow-[2px_2px_0px_#ca8a04]' : app.status === 'shortlisted' ? 'bg-[#dcfce7] text-green-800 border-green-400 shadow-[2px_2px_0px_#16a34a]' : 'bg-rose-100 text-rose-800 border-rose-400 shadow-[2px_2px_0px_#e11d48]'} border-2 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5`}>
                     <span className="material-symbols-outlined text-[12px]">schedule</span> {app.status}
                  </span>
               </div>
               <div className="col-span-2 text-xs font-bold text-foreground py-1 md:py-0">
                  {new Date(app.createdAt).toLocaleDateString()}
               </div>
               <div className="col-span-2 md:text-right">
                  <Link href={`/trainer/applications/${app.id}`} className="inline-block border-2 border-foreground bg-white text-foreground px-4 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-foreground hover:text-white transition-colors shadow-[2px_2px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none w-full md:w-auto text-center">View</Link>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}
