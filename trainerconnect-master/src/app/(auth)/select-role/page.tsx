"use client";

import { useState } from "react";
import { selectRoleAction } from "@/actions/role";
import { useTransition } from "react";

export default function SelectRolePage() {
  const [isPending, startTransition] = useTransition();
  const [stagedRole, setStagedRole] = useState<"trainer" | "recruiter" | null>(null);

  const handleConfirm = () => {
    if (!stagedRole) return;
    startTransition(() => {
      selectRoleAction(stagedRole);
    });
  };

  const handleCancel = () => {
    setStagedRole(null);
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tight text-foreground mb-2">Choose Your Role</h1>
        <p className="text-sm font-medium text-on-surface-variant">How do you want to use TrainersConnect?</p>
      </div>

      <div className="grid gap-4 mb-6">
        <button 
          onClick={() => setStagedRole("trainer")}
          disabled={isPending}
          className={`text-left border-2 p-6 transition-all relative outline-none ${
            stagedRole === "trainer" || isPending
              ? "bg-white border-outline" 
              : "bg-white border-outline hover:border-primary hover:shadow-solid"
          }`}
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-3xl text-foreground">school</span>
          </div>
          <h3 className="font-black text-lg uppercase tracking-tight mb-1 text-foreground">I am a Trainer</h3>
          <p className="text-sm text-on-surface-variant font-medium">Find enterprise mandates, showcase your expertise, and get hired.</p>
        </button>

        <button 
          onClick={() => setStagedRole("recruiter")}
          disabled={isPending}
          className={`text-left border-2 p-6 transition-all relative outline-none ${
            stagedRole === "recruiter" || isPending
              ? "bg-white border-outline" 
              : "bg-white border-outline hover:border-primary hover:shadow-solid"
          }`}
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-3xl text-foreground">apartment</span>
          </div>
          <h3 className="font-black text-lg uppercase tracking-tight mb-1 text-foreground">I am a Recruiter</h3>
          <p className="text-sm text-on-surface-variant font-medium">Post exact training requirements and hire verified professionals.</p>
        </button>
      </div>
      
      <div className="text-center pt-4">
        <p className="text-[11px] text-on-surface-variant max-w-[280px] mx-auto leading-relaxed uppercase tracking-widest font-bold">
          You cannot change this later.
        </p>
      </div>

      {/* Confirmation Modal */}
      {stagedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f172a] p-6 max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
            <div className="mb-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">
                  {stagedRole === "trainer" ? "school" : "apartment"}
                </span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-foreground mb-2">
                Confirm Role
              </h2>
              <p className="text-sm font-medium text-on-surface-variant">
                Are you sure you want to proceed as a <strong className="text-foreground capitalize">{stagedRole}</strong>?
                <br/><br/>
                <span className="text-error font-bold">This decision is permanent and cannot be changed.</span>
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                disabled={isPending}
                className="flex-1 border-2 border-foreground py-3 font-bold uppercase tracking-widest text-xs hover:bg-slate-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={isPending}
                className="flex-1 bg-primary text-white border-2 border-foreground py-3 font-bold uppercase tracking-widest text-xs shadow-solid hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-50 disabled:translate-x-[2px] disabled:translate-y-[2px] flex justify-center items-center gap-2"
              >
                {isPending ? (
                   <span className="material-symbols-outlined animate-spin text-sm">refresh</span>
                ) : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
