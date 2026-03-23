"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center min-h-[60vh]">
      <div className="w-16 h-16 bg-red-100 border-4 border-red-500 rounded-full flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-red-500 text-3xl">warning</span>
      </div>
      <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-4">Something went wrong</h1>
      <p className="text-on-surface-variant font-medium max-w-md mb-8">
        We encountered an unexpected error while trying to process your request.
      </p>
      <div className="flex gap-4">
         <button 
           onClick={() => reset()}
           className="bg-background text-foreground font-bold uppercase tracking-widest px-6 py-3 border-2 border-foreground hover:bg-slate-50 transition-colors shadow-[4px_4px_0px_#0f172a]"
         >
           Try Again
         </button>
         <Link 
           href="/" 
           className="bg-primary text-white font-bold uppercase tracking-widest px-6 py-3 border-2 border-foreground shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
         >
           Go Home
         </Link>
      </div>
    </div>
  );
}
