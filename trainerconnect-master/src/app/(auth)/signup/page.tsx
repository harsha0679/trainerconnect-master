"use client";

import { useActionState } from "react";
import { signupAction, googleLoginAction } from "@/actions/auth";
import Link from "next/link";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending}
      className="w-full bg-primary text-primary-foreground py-3 font-bold uppercase tracking-widest text-sm shadow-solid shadow-solid-hover disabled:opacity-50 mt-4"
    >
      {pending ? "Creating Account..." : "Create Account"}
    </button>
  );
}

export default function SignupPage() {
  const [state, formAction] = useActionState(signupAction, undefined);

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tight text-foreground mb-2">Join TrainersConnect</h1>
        <p className="text-sm font-medium text-on-surface-variant">The elite marketplace for corporate trainers.</p>
      </div>

      <form action={googleLoginAction} className="mb-6">
        <button type="submit" className="w-full flex items-center justify-center gap-3 bg-white border-2 border-outline py-3 font-bold text-sm text-foreground hover:bg-slate-50 transition-colors shadow-solid shadow-solid-hover">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
          Join with Google
        </button>
      </form>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-outline"></div>
        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">or register below</span>
        <div className="flex-1 h-px bg-outline"></div>
      </div>

      <form action={formAction} className="space-y-4">
        {state?.error && (
          <div className="bg-error-container text-error text-sm font-bold p-3 border border-error">
            {state.error}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Full Name</label>
          <input 
            type="text" 
            name="name" 
            required 
            placeholder="Jane Doe"
            className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
          />
        </div>
        
        <div className="space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Email Address</label>
          <input 
            type="email" 
            name="email" 
            required 
            placeholder="you@company.com"
            className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Password</label>
          <input 
            type="password" 
            name="password" 
            minLength={8}
            required
            placeholder="At least 8 characters" 
            className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
          />
        </div>

        <SubmitButton />
      </form>

      <div className="mt-8 pt-6 border-t border-outline text-center">
        <p className="text-[11px] text-on-surface-variant max-w-[280px] mx-auto leading-relaxed">
          By signing up, you agree to our <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
        </p>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm font-medium text-on-surface-variant">
          Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
