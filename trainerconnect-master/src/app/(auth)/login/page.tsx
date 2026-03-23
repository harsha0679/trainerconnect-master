"use client";

import { useActionState } from "react";
import { loginAction, googleLoginAction } from "@/actions/auth";
import Link from "next/link";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending}
      className="w-full bg-primary text-primary-foreground py-3 font-bold uppercase tracking-widest text-sm shadow-solid shadow-solid-hover disabled:opacity-50"
    >
      {pending ? "Signing in..." : "Sign In to Account"}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useActionState(loginAction, undefined);

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tight text-foreground mb-2">Welcome Back</h1>
        <p className="text-sm font-medium text-on-surface-variant">Access your TrainersConnect dashboard.</p>
      </div>

      <form action={googleLoginAction} className="mb-6">
        <button type="submit" className="w-full flex items-center justify-center gap-3 bg-white border-2 border-outline py-3 font-bold text-sm text-foreground hover:bg-slate-50 transition-colors shadow-solid shadow-solid-hover">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>
      </form>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-outline"></div>
        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">or use email</span>
        <div className="flex-1 h-px bg-outline"></div>
      </div>

      <form action={formAction} className="space-y-4 relative">
        {state?.error && (
          <div className="bg-error-container text-error text-sm font-bold p-3 border border-error">
            {state.error}
          </div>
        )}
        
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

        <div className="space-y-1.5 relative">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-black uppercase tracking-widest text-foreground block">Password</label>
            <Link href="/forgot-password" className="text-[11px] font-bold text-primary hover:underline">Forgot?</Link>
          </div>
          <input 
            type="password" 
            name="password" 
            required
            placeholder="••••••••" 
            className="w-full border-2 border-outline bg-background p-3 text-sm focus:border-primary focus:ring-0 outline-none transition-colors"
          />
        </div>

        <div className="pt-2">
          <SubmitButton />
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-outline text-center">
        <p className="text-sm font-medium text-on-surface-variant">
          New to TradersConnect? <Link href="/signup" className="text-primary font-bold hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
