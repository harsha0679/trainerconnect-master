"use client";

import Link from 'next/link';
import { useActionState } from 'react';
import { createRecruiterProfileAction } from '@/actions/recruiter';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
   const { pending } = useFormStatus();
   return (
      <button 
         type="submit" 
         disabled={pending}
         className="inline-block bg-foreground text-white border-2 border-foreground px-10 py-5 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#0f46bd] hover:translate-x-[2px] hover:translate-y-[2px] transition-all hover:shadow-[2px_2px_0px_#0f46bd] disabled:opacity-50"
      >
         {pending ? "Saving..." : "Save & Continue"}
      </button>
   );
}

export default function RecruiterOnboardingPage() {
  const [state, formAction] = useActionState(createRecruiterProfileAction, undefined);

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto py-12">
      <div className="mb-12 text-center">
         <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-outline shadow-outline-solid mb-6">
             <span className="material-symbols-outlined text-primary text-sm">domain</span>
             <span className="text-[10px] font-bold tracking-widest uppercase text-foreground">L&D Setup</span>
         </div>
         <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-4">Company Profile</h1>
         <p className="text-lg text-on-surface-variant font-medium max-w-xl mx-auto">Verify your organization details to start posting high-value enterprise mandates.</p>
      </div>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f46bd] p-8 md:p-12 mb-10">
         <div className="flex justify-between items-center mb-12 relative before:absolute before:inset-0 before:top-1/2 before:-translate-y-1/2 before:w-full before:h-1 before:bg-outline before:z-0 px-24">
            <div className="relative z-10 bg-white border-4 border-primary text-primary w-12 h-12 flex items-center justify-center font-black rounded-full shadow-[2px_2px_0px_#0f172a]">1</div>
            <div className="relative z-10 bg-slate-50 border-4 border-outline text-outline w-12 h-12 flex items-center justify-center font-black rounded-full">2</div>
         </div>

         <form action={formAction} className="space-y-8">
            {state?.error && (
              <div className="bg-error-container text-error text-sm font-bold p-3 border border-error">
                {state.error}
              </div>
            )}
            <div className="space-y-6">
               <h3 className="text-xl font-black uppercase tracking-widest text-foreground border-b-4 border-outline pb-4 flex items-center gap-2">
                 <span className="material-symbols-outlined text-primary">corporate_fare</span> Organization Details
               </h3>
               
               <div className="space-y-1.5 pt-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Company Name</label>
                  <input type="text" name="orgName" required placeholder="e.g. ACME Corp" className="w-full border-2 border-outline bg-background p-4 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
               </div>

               <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Company Website</label>
                  <input type="url" name="website" placeholder="https://" className="w-full border-2 border-outline bg-background p-4 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                     <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Industry / Type</label>
                     <select name="orgType" className="w-full border-2 border-outline bg-background p-4 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors">
                       <option value="corporate">Corporate / Enterprise</option>
                       <option value="startup">Startup</option>
                       <option value="institute">Educational Institute</option>
                       <option value="agency">Training Agency</option>
                       <option value="other">Other</option>
                     </select>
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Company Size</label>
                     <select name="companySize" className="w-full border-2 border-outline bg-background p-4 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors">
                       <option value="1-50">1-50 Employees</option>
                       <option value="51-200">51-200 Employees</option>
                       <option value="201-1000">201-1000 Employees</option>
                       <option value="1000+">1000+ Employees</option>
                     </select>
                  </div>
               </div>
            </div>

            <div className="pt-8 border-t-4 border-outline text-right mt-12">
               <SubmitButton />
            </div>
         </form>
      </div>
    </div>
  );
}
