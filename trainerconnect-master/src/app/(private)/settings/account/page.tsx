import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const metadata = { title: "Account Settings | TrainersConnect" };

export default async function AccountSettingsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });
  if (!user) return null;

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto">
      <Link href="/settings" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary mb-8 transition-colors">
         <span className="material-symbols-outlined text-lg">arrow_back</span> Back to Settings
      </Link>
      <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-8">Account Details</h1>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f172a] p-8 md:p-12">
         <form className="space-y-8">
            <div className="space-y-6 border-b-4 border-outline pb-8">
               <h3 className="text-lg font-black uppercase tracking-widest text-foreground flex items-center gap-2"><span className="material-symbols-outlined text-primary">person</span> Basic Information</h3>
               
               <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Full Name</label>
                  <input type="text" defaultValue={user.name || ""} className="w-full border-2 border-foreground bg-background p-3 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors shadow-inner" />
               </div>

               <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Email Address</label>
                  <input type="email" defaultValue={user.email} disabled className="w-full border-2 border-outline bg-slate-100 p-3 text-sm font-bold text-on-surface-variant outline-none" />
                  <p className="text-[10px] uppercase font-bold text-primary mt-2 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">lock</span> Contact support to change email.</p>
               </div>
            </div>

            <div className="space-y-6 border-b-4 border-outline pb-8">
               <h3 className="text-lg font-black uppercase tracking-widest text-foreground flex items-center gap-2"><span className="material-symbols-outlined text-primary">security</span> Security</h3>
               
               <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors" />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                     <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">New Password</label>
                     <input type="password" placeholder="••••••••" className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors" />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Confirm Password</label>
                     <input type="password" placeholder="••••••••" className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors" />
                  </div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">
               <button type="button" className="bg-transparent text-foreground border-2 border-transparent px-8 py-4 font-black uppercase tracking-widest text-sm hover:border-foreground transition-all">Cancel</button>
               <button type="button" className="bg-primary text-white border-2 border-foreground px-10 py-4 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all hover:shadow-[2px_2px_0px_#0f172a]">Save Changes</button>
            </div>
         </form>
      </div>
    </div>
  );
}
