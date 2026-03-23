"use client";

import Link from 'next/link';
import React, { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="border-b-4 border-foreground bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-sm -rotate-6 group-hover:rotate-0 transition-transform"></div>
          <span className="text-xl font-black tracking-tighter uppercase text-foreground">
            Trainers<span className="text-primary">Connect</span>
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-foreground">
          <Link href="/positions" className="hover:text-primary hover:-translate-y-0.5 transition-transform">Mandates</Link>
          <Link href="/trainers" className="hover:text-primary hover:-translate-y-0.5 transition-transform">Trainers</Link>
          <Link href="/how-it-works" className="hover:text-primary hover:-translate-y-0.5 transition-transform">How It Works</Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="text-[10px] font-black uppercase tracking-widest text-foreground hover:text-primary">Log In</Link>
          <Link href="/select-role" className="bg-primary text-white border-2 border-foreground px-5 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-foreground transition-colors shadow-[2px_2px_0px_#0f172a] hover:translate-y-px hover:translate-x-px hover:shadow-none">
            Join Platform
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-foreground transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-20 left-0 w-full bg-white border-b-4 border-foreground transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen border-b-4 pointer-events-auto' : 'max-h-0 border-b-0 pointer-events-none'}`}>
        <nav className="flex flex-col p-6 gap-6 text-sm font-black uppercase tracking-widest text-foreground">
          <Link href="/positions" onClick={() => setIsOpen(false)} className="pb-4 border-b-2 border-outline hover:text-primary transition-colors flex justify-between items-center">
             Mandates <span className="material-symbols-outlined text-outline">arrow_forward</span>
          </Link>
          <Link href="/trainers" onClick={() => setIsOpen(false)} className="pb-4 border-b-2 border-outline hover:text-primary transition-colors flex justify-between items-center">
             Trainers <span className="material-symbols-outlined text-outline">arrow_forward</span>
          </Link>
          <Link href="/how-it-works" onClick={() => setIsOpen(false)} className="pb-4 border-b-2 border-outline hover:text-primary transition-colors flex justify-between items-center">
             How It Works <span className="material-symbols-outlined text-outline">arrow_forward</span>
          </Link>
          
          <div className="flex flex-col gap-4 pt-4">
             <Link href="/select-role" onClick={() => setIsOpen(false)} className="w-full text-center bg-primary text-white border-2 border-foreground px-5 py-4 text-xs font-black uppercase tracking-widest shadow-[4px_4px_0px_#0f172a] active:translate-y-1 active:translate-x-1 active:shadow-none">
               Join Platform
             </Link>
             <Link href="/login" onClick={() => setIsOpen(false)} className="w-full text-center bg-white text-foreground border-2 border-foreground px-5 py-4 text-xs font-black uppercase tracking-widest shadow-[4px_4px_0px_transparent] active:bg-slate-50">
               Log In
             </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
