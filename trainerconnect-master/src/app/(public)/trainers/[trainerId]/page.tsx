import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { trainerProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";

async function getTrainer(slug: string) {
  const profile = await db.query.trainerProfiles.findFirst({
    where: eq(trainerProfiles.slug, slug),
    with: {
      user: true,
      skills: true,
      certifications: true,
      workHistory: true
    }
  });

  if (!profile && slug.length === 36) {
    return await db.query.trainerProfiles.findFirst({
      where: eq(trainerProfiles.id, slug),
      with: {
        user: true,
        skills: true,
        certifications: true,
        workHistory: true
      }
    });
  }
  return profile;
}

export async function generateMetadata({ params }: { params: { trainerId: string } }): Promise<Metadata> {
  const trainerId = (await params).trainerId;
  const trainer = await getTrainer(trainerId);
  if (!trainer) return { title: "Trainer Not Found" };
  return {
    title: `${trainer.user?.name} | Expert Trainer on TrainersConnect`,
    description: trainer.summary?.substring(0, 160) || "",
  };
}

export default async function TrainerProfilePage({ params }: { params: { trainerId: string } }) {
  const trainerId = (await params).trainerId;
  const trainer = await getTrainer(trainerId);
  if (!trainer) notFound();

  // JSON-LD structured data for Person
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Person",
    "name": trainer.user?.name,
    "description": trainer.summary,
    "jobTitle": "Corporate Trainer",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": trainer.user?.city || "India",
      "addressCountry": "IN"
    },
    "knowsAbout": trainer.skills.map(s => s.skill)
  };

  return (
    <div className="bg-background min-h-screen py-10 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-[800px] mx-auto">
        <Link href="/trainers" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary mb-8 transition-colors">
          <span className="material-symbols-outlined text-lg">arrow_back</span> Back to Trainers
        </Link>

        {/* Header Profile Section */}
        <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f46bd] p-8 md:p-12 mb-8 relative">
           <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-24 h-24 md:w-32 md:h-32 border-4 border-foreground rounded-full flex-shrink-0 shadow-[4px_4px_0px_#0f172a] bg-slate-200 flex items-center justify-center text-4xl font-black text-primary overflow-hidden">
                 {trainer.user?.name?.charAt(0) || 'T'}
              </div>
              <div className="flex-1">
                 <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-3 text-foreground">{trainer.user?.name}</h1>
                 <p className="text-xl font-bold text-secondary flex items-center gap-1.5 mb-4">
                    <span className="material-symbols-outlined">location_on</span> {trainer.user?.city || 'Remote'}
                 </p>
                 <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest text-foreground">
                    <span className="border-2 border-outline px-3 py-1">Exp: {trainer.experienceYears || 0} Years</span>
                    <span className="border-2 border-outline px-3 py-1 bg-yellow-100 text-yellow-800 border-yellow-300">Verified Expert</span>
                 </div>
              </div>
              <div className="w-full md:w-auto text-center md:text-right bg-slate-50 border-4 border-foreground p-6 shadow-[4px_4px_0px_#0f172a]">
                 <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Indicative Rate</span>
                 <span className="block text-2xl font-black text-foreground">₹{(trainer.dayRateMin || 0) / 1000}k - {(trainer.dayRateMax || 0) / 1000}k<span className="text-xs font-bold text-on-surface-variant">/day</span></span>
              </div>
           </div>

           <div className="mt-10 border-t-4 border-outline pt-8">
              <h3 className="text-lg font-black uppercase tracking-widest mb-4">Professional Summary</h3>
              <p className="font-medium text-on-surface-variant leading-relaxed text-base whitespace-pre-line">{trainer.summary}</p>
           </div>
        </div>

        {/* Details Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
           <div className="bg-white border-2 border-outline p-8 hover:border-foreground transition-colors">
              <h3 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2"><span className="material-symbols-outlined text-primary">psychology</span> Top Skills</h3>
              <div className="flex flex-wrap gap-2">
                 {trainer.skills.length === 0 && <span className="text-sm font-medium text-on-surface-variant">No skills listed yet.</span>}
                 {trainer.skills.map(s => (
                    <span key={s.skill} className="bg-background border border-outline px-3 py-1.5 text-sm font-bold">{s.skill}</span>
                 ))}
              </div>
           </div>
           
           <div className="bg-white border-2 border-outline p-8 hover:border-foreground transition-colors">
              <h3 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2"><span className="material-symbols-outlined text-primary">verified</span> Certifications</h3>
              <ul className="space-y-4">
                 {trainer.certifications.length === 0 && <span className="text-sm font-medium text-on-surface-variant">No certifications listed yet.</span>}
                 {trainer.certifications.map(c => (
                    <li key={c.title} className="flex items-start gap-3 text-sm font-bold text-foreground">
                       <span className="material-symbols-outlined text-secondary text-base mt-0.5">workspace_premium</span>
                       {c.title} {c.issuer && <span className="text-xs text-on-surface-variant font-medium block">{c.issuer}</span>}
                    </li>
                 ))}
              </ul>
           </div>
        </div>

        <div className="bg-white border-2 border-outline p-8 mb-12">
           <h3 className="text-lg font-black uppercase tracking-widest mb-8 border-b-2 border-outline pb-4">Experience Highlights</h3>
           {trainer.workHistory.length === 0 ? (
             <p className="text-sm font-medium text-on-surface-variant">No experience highlights provided.</p>
           ) : (
           <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline before:to-transparent">
               {trainer.workHistory.map((w, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-6 h-6 rounded-full border-4 border-white bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-white"></div>
                     <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-4 border-2 border-outline bg-background focus:border-primary shadow-solid">
                         <div className="flex justify-between flex-col md:flex-row mb-1">
                            <span className="font-black text-foreground uppercase tracking-tight">{w.role}</span>
                            <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">
                               {w.startDate ? new Date(w.startDate).getFullYear() : ''} - {w.endDate ? new Date(w.endDate).getFullYear() : 'Present'}
                            </span>
                         </div>
                         <p className="text-xs font-bold text-secondary">@ {w.organization}</p>
                     </div>
                  </div>
               ))}
           </div>
           )}
        </div>

        {/* CTA */}
        <div className="bg-foreground text-white p-8 md:p-12 text-center shadow-[12px_12px_0px_#0f46bd] border-4 border-primary">
           <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Message {trainer.user?.name?.split(' ')[0] || 'Trainer'}</h2>
           <p className="text-slate-400 font-medium mb-8 max-w-lg mx-auto">Discuss your training mandate, verify technical alignment, and negotiate pricing directly through our messaging hub.</p>
           <button className="bg-primary text-white border-2 border-primary px-10 py-5 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#ffffff] hover:shadow-[2px_2px_0px_#ffffff] hover:translate-x-[2px] transition-all">
               Start Conversation
           </button>
        </div>
      </div>
    </div>
  );
}
