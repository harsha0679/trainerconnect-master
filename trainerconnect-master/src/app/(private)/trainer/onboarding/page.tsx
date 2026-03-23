"use client";

import Link from 'next/link';
import { useActionState } from 'react';
import { createTrainerProfileAction } from '@/actions/trainer';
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

export default function TrainerOnboardingPage() {
  const [state, formAction] = useActionState(createTrainerProfileAction, undefined);

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto py-12">
      <div className="mb-12 text-center">
         <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-outline shadow-outline-solid mb-6">
             <span className="material-symbols-outlined text-primary text-sm">school</span>
             <span className="text-[10px] font-bold tracking-widest uppercase text-foreground">Trainer Setup</span>
         </div>
         <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-4">Complete Profile</h1>
         <p className="text-lg text-on-surface-variant font-medium max-w-xl mx-auto">Build a comprehensive professional profile to unlock high-value enterprise mandates.</p>
      </div>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f46bd] p-8 md:p-12 mb-10">
         <div className="flex justify-between items-center mb-12 relative before:absolute before:inset-0 before:top-1/2 before:-translate-y-1/2 before:w-full before:h-1 before:bg-outline before:z-0">
            <div className="relative z-10 bg-white border-4 border-primary text-primary w-12 h-12 flex items-center justify-center font-black rounded-full shadow-[2px_2px_0px_#0f172a]">1</div>
            <div className="relative z-10 bg-slate-50 border-4 border-outline text-outline w-12 h-12 flex items-center justify-center font-black rounded-full">2</div>
            <div className="relative z-10 bg-slate-50 border-4 border-outline text-outline w-12 h-12 flex items-center justify-center font-black rounded-full">3</div>
         </div>

         <form action={formAction} className="space-y-8">
            {state?.error && (
              <div className="bg-error-container text-error text-sm font-bold p-3 border border-error">
                {state.error}
              </div>
            )}
            
            <div className="space-y-6">
               <h3 className="text-xl font-black uppercase tracking-widest text-foreground border-b-4 border-outline pb-4 flex items-center gap-2">
                 <span className="material-symbols-outlined text-primary">person</span> Personal Details
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-1.5">
                     <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Current City</label>
                     <input name="city" required type="text" placeholder="e.g. Bangalore" className="w-full border-2 border-outline bg-background p-3 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Phone Number</label>
                     <input name="phone" required type="tel" placeholder="+91 98765 43210" className="w-full border-2 border-outline bg-background p-3 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
                  </div>
               </div>

               <div className="space-y-1.5 border-t-2 border-outline pt-8">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Professional Headline</label>
                  <p className="text-xs text-on-surface-variant font-bold mb-3 uppercase tracking-widest">This is the first thing recruiters see.</p>
                  <input name="headline" required type="text" placeholder="e.g. Expert Agile Coach & Scrum Trainer" className="w-full border-2 border-outline bg-background p-4 text-sm font-bold focus:border-primary focus:ring-0 outline-none transition-colors" />
               </div>

               <div className="space-y-1.5 pt-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Professional Summary</label>
                  <textarea name="summary" required rows={5} placeholder="Summarize your training experience, audience sizes, and feedback scores..." className="w-full border-2 border-outline bg-background p-4 text-sm font-medium focus:border-primary focus:ring-0 outline-none transition-colors resize-none"></textarea>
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
