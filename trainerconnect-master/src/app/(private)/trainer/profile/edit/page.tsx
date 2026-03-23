import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { trainerProfiles, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createTrainerProfileAction } from "@/actions/trainer";

export const metadata = { title: "Edit Profile | TrainersConnect" };

export default async function TrainerProfileEditPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });
  const trainer = await db.query.trainerProfiles.findFirst({
    where: eq(trainerProfiles.userId, session.user.id),
  });

  // Parse headline + summary if stored with \\n\\n separator
  const summaryParts = (trainer?.summary || "").split("\n\n");
  const headline = summaryParts[0] || "";
  const summaryBody = summaryParts.slice(1).join("\n\n");

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto">
      <Link href="/trainer/dashboard" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary mb-8 transition-colors">
         <span className="material-symbols-outlined text-lg">arrow_back</span> Back to Dashboard
      </Link>
      <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-8">Edit Profile</h1>

      <form action={createTrainerProfileAction.bind(null, null) as any} className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f172a] p-8 md:p-12 space-y-8">
         <div className="space-y-6">
            <div className="space-y-1.5">
               <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Headline / Tagline</label>
               <input type="text" name="headline" defaultValue={headline} placeholder="e.g. Senior Leadership Trainer | 10+ Years" className="w-full border-2 border-foreground bg-background p-3 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
            </div>
            <div className="space-y-1.5">
               <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Professional Summary</label>
               <textarea name="summary" defaultValue={summaryBody} rows={5} placeholder="Tell recruiters about your expertise, experience, and training philosophy..." className="w-full border-2 border-foreground bg-background p-3 text-sm font-medium focus:border-primary focus:ring-0 outline-none transition-colors resize-none"></textarea>
            </div>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
               <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">City</label>
               <input type="text" name="city" defaultValue={user?.city || ""} placeholder="Mumbai" className="w-full border-2 border-foreground bg-background p-3 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
            </div>
            <div className="space-y-1.5">
               <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Phone</label>
               <input type="text" name="phone" defaultValue={user?.phone || ""} placeholder="+91..." className="w-full border-2 border-foreground bg-background p-3 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
            </div>
         </div>
         <div className="flex justify-end gap-4 pt-4 border-t-4 border-outline">
            <Link href="/trainer/dashboard" className="bg-transparent text-foreground border-2 border-transparent px-8 py-4 font-black uppercase tracking-widest text-sm hover:border-foreground transition-all">Cancel</Link>
            <button type="submit" className="bg-primary text-white border-2 border-foreground px-10 py-4 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all hover:shadow-[2px_2px_0px_#0f172a]">Save Profile</button>
         </div>
      </form>
    </div>
  );
}
