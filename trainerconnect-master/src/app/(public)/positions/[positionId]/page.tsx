import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { positions } from "@/db/schema";
import { eq } from "drizzle-orm";

async function getPosition(slug: string) {
  return await db.query.positions.findFirst({
    where: eq(positions.slug, slug),
    with: {
      recruiter: true
    }
  });
}

export async function generateMetadata({ params }: { params: { positionId: string } }): Promise<Metadata> {
  // Add awat to params in Next.js 15
  const positionId = (await params).positionId;
  const position = await getPosition(positionId);
  if (!position) return { title: "Position Not Found" };
  return {
    title: `${position.title} | TrainersConnect`,
    description: position.recruiterNote?.substring(0, 160) || "",
  };
}

export default async function PositionDetailPage({ params }: { params: { positionId: string } }) {
  const positionId = (await params).positionId;
  const position = await getPosition(positionId);
  if (!position) notFound();

  // JSON-LD structured data for Google Jobs
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    "title": position.title,
    "description": position.recruiterNote,
    "hiringOrganization": {
      "@type": "Organization",
      "name": position.recruiter?.orgName || "Unknown Organization"
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": position.city,
        "addressCountry": "IN"
      }
    },
    "baseSalary": {
      "@type": "MonetaryAmount",
      "currency": "INR",
      "value": {
        "@type": "QuantitativeValue",
        "minValue": position.budgetMin || 0,
        "maxValue": position.budgetMax || 0,
        "unitText": "DAY"
      }
    },
    "datePosted": position.createdAt,
    "validThrough": position.startDate,
    "employmentType": "CONTRACTOR"
  };

  return (
    <div className="bg-background min-h-screen py-10 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-[1000px] mx-auto">
        <Link href="/positions" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-primary mb-8 transition-colors">
          <span className="material-symbols-outlined text-lg">arrow_back</span> Back to Mandates
        </Link>
        
        <div className="bg-white border-4 border-foreground p-8 md:p-12 mb-8 shadow-[8px_8px_0px_#0f46bd]">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10 border-b-4 border-outline pb-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-primary text-white border-2 border-foreground px-3 py-1 text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0px_#0f172a]">{position.mode}</span>
                {position.recruiter?.verified && (
                  <span className="bg-[#f0f9ff] text-sky-700 border-2 border-sky-700 px-3 py-1 text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-[2px_2px_0px_#0369a1]">
                    <span className="material-symbols-outlined text-[12px]">verified</span> Verified Buyer
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-foreground mb-4 leading-none">{position.title}</h1>
              <p className="text-xl font-bold text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined">corporate_fare</span> {position.recruiter?.orgName}
              </p>
            </div>

            <div className="bg-white border-4 border-foreground p-6 w-full md:w-auto flex-shrink-0 text-center md:text-right shadow-[4px_4px_0px_#0f172a] transform md:rotate-2">
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Approved Budget</span>
              <span className="block text-3xl font-black text-secondary">
                 {position.budgetMax ? `₹${position.budgetMax.toLocaleString()}` : 'Negotiable'}
                 {position.budgetMax && <span className="text-sm font-bold text-on-surface-variant">/day</span>}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div>
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Location</span>
              <span className="text-sm font-bold text-foreground flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">location_on</span> {position.city || 'Remote'}</span>
            </div>
            <div>
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Duration</span>
              <span className="text-sm font-bold text-foreground flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">schedule</span> {position.duration || 'Not specified'}</span>
            </div>
            <div>
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Start Date</span>
              <span className="text-sm font-bold text-foreground flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">calendar_today</span> {position.startDate ? new Date(position.startDate).toLocaleDateString() : 'ASAP'}</span>
            </div>
            <div>
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-1">Audience</span>
              <span className="text-sm font-bold text-foreground flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">groups</span> {position.targetAudience || 'Corporate'}</span>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-lg font-black uppercase tracking-widest text-foreground mb-4 border-b-2 border-primary pb-2 inline-block">Requirement Description</h3>
            <div className="prose prose-slate max-w-none text-on-surface-variant font-medium leading-relaxed whitespace-pre-line">
              <p>{position.recruiterNote || 'No detailed description provided.'}</p>
            </div>
          </div>

          <div className="pt-10 border-t-2 border-outline flex flex-col sm:flex-row gap-6">
             <Link href={`/positions/${position.slug || position.id}/apply`} className="flex-1 bg-primary text-primary-foreground py-5 text-center font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_#0f172a] hover:shadow-[2px_2px_0px_#0f172a] hover:translate-x-[2px] border-2 border-foreground hover:translate-y-[2px] transition-all">
                Apply for this Mandate
             </Link>
             <button className="bg-white border-2 border-foreground text-foreground px-8 py-5 font-black uppercase tracking-widest text-sm hover:bg-slate-50 shadow-[4px_4px_0px_#0f172a] hover:shadow-[2px_2px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined relative top-[-1px]">bookmark</span> Save Mandate
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
