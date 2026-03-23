"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function PrivateNav({ role, logoutAction }: { role: string; logoutAction: () => void }) {
  const pathname = usePathname();

  // Desktop Sidebar remains intact. Mobile layout splits into Top Header & Bottom Tab Bar
  return (
    <>
      {/* Mobile Top Header */}
      <header className="md:hidden fixed top-0 w-full bg-white border-b-2 border-outline flex justify-between items-center h-14 px-4 z-40">
          <Link href={`/${role}/dashboard`} className="flex items-center gap-2">
             <span className="material-symbols-outlined text-primary text-xl">grid_view</span>
             <span className="text-foreground font-black tracking-tighter uppercase text-sm">TrainersConnect</span>
          </Link>
          <div className="flex items-center gap-3">
             <Link href="/notifications" className="relative text-foreground hover:text-primary">
                <span className="material-symbols-outlined text-xl">notifications</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
             </Link>
             <button onClick={() => logoutAction()} title="Log Out" className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase">
                {role.charAt(0)}
             </button>
          </div>
      </header>

      {/* Desktop Sidebar (hidden on mobile) */}
      <aside className="w-64 bg-white border-r-4 border-foreground flex-col hidden md:flex shrink-0 shadow-[4px_0px_0px_#0f172a] z-20">
          <div className="p-6 border-b-4 border-outline">
            <Link href={`/${role}/dashboard`} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">grid_view</span>
              <span className="text-foreground font-black tracking-tighter uppercase text-sm">Trainers<span className="text-primary">Connect</span></span>
            </Link>
          </div>
          
          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
             <Link href={`/${role}/dashboard`} className={`flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all ${pathname.includes('dashboard') ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary border-l-4 border-transparent'}`}>
               <span className="material-symbols-outlined text-lg">dashboard</span> Dashboard
             </Link>
             
             {role === 'recruiter' && (
                <Link href={`/recruiter/positions/new`} className={`flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all ${pathname.includes('new') ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary border-l-4 border-transparent'}`}>
                  <span className="material-symbols-outlined text-lg">add_circle</span> Post Mandate
                </Link>
             )}
             
             <Link href={`/${role}/applications`} className={`flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all ${pathname.includes('applications') ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary border-l-4 border-transparent'}`}>
               <span className="material-symbols-outlined text-lg">assignment</span> {role === 'recruiter' ? 'Applicants' : 'Applications'}
             </Link>
             
             <Link href="/messages" className={`flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all relative ${pathname.includes('messages') ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary border-l-4 border-transparent'}`}>
               <span className="material-symbols-outlined text-lg">chat</span> Messages
               <span className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary text-white text-[10px] w-5 h-5 flex items-center justify-center font-bold">2</span>
             </Link>
             
             <Link href="/notifications" className={`flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all ${pathname.includes('notifications') ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary border-l-4 border-transparent'}`}>
               <span className="material-symbols-outlined text-lg">notifications</span> Notifications
             </Link>
          </div>
          
          <div className="p-4 border-t-4 border-outline space-y-2">
             <Link href="/settings" className={`flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest transition-all ${pathname.includes('settings') ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-primary/5 hover:text-primary border-l-4 border-transparent'}`}>
               <span className="material-symbols-outlined text-lg">settings</span> Settings
             </Link>
             
            <button 
              onClick={() => logoutAction()} 
              className="w-full flex items-center gap-4 px-4 py-4 text-xs font-black uppercase tracking-widest text-error hover:bg-error/5 transition-all text-left border-2 border-transparent hover:border-error"
            >
               <span className="material-symbols-outlined text-lg">logout</span> Log Out
            </button>
          </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-outline flex justify-around items-center h-16 z-40 shadow-[0px_-4px_10px_rgb(0,0,0,0.05)] pb-safe">
         
         {role === 'recruiter' ? (
           <>
             {/* RECRUITER (4 Tabs) */}
             <Link href={`/recruiter/dashboard`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 ${pathname.includes('dashboard') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[24px] mb-0.5">grid_view</span>
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Dashboard</span>
             </Link>
             <Link href={`/recruiter/positions`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 ${pathname.includes('positions') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[24px] mb-0.5">work</span>
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Positions</span>
             </Link>
             <Link href={`/messages`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 relative ${pathname.includes('messages') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[24px] mb-0.5">chat</span>
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Messages</span>
                {/* Minimal notification indicator */}
                <span className="absolute top-2 right-6 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
             </Link>
             <Link href={`/settings`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 ${pathname.includes('settings') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[24px] mb-0.5">person</span>
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Profile</span>
             </Link>
           </>
         ) : (
           <>
             {/* TRAINER (5 Tabs) */}
             <Link href={`/trainer/dashboard`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 ${pathname.includes('dashboard') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[22px] mb-0.5">grid_view</span>
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">Dashboard</span>
             </Link>
             <Link href={`/notifications`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 relative ${pathname.includes('notifications') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[22px] mb-0.5">inbox</span>
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">Inbox</span>
                {/* Minimal notification indicator */}
                <span className="absolute top-2 right-4 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
             </Link>
             <Link href={`/trainer/applications`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 ${pathname.includes('applications') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[22px] mb-0.5">insert_chart</span> {/* Using Insert Chart from stitch */}
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">Workbench</span>
             </Link>
             <Link href={`/messages`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 relative ${pathname.includes('messages') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[22px] mb-0.5">chat</span>
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">Messages</span>
             </Link>
             <Link href={`/settings`} className={`flex flex-col items-center justify-center w-full h-full border-t-[3px] pt-1 ${pathname.includes('settings') ? 'border-primary text-primary' : 'border-transparent text-secondary hover:text-primary'}`}>
                <span className="material-symbols-outlined text-[22px] mb-0.5">person</span>
                <span className="text-[9px] font-black uppercase tracking-widest leading-none">Profile</span>
             </Link>
           </>
         )}
      </nav>
    </>
  );
}
