import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0f172a] text-white py-20 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">grid_view</span>
              <span className="font-black tracking-tighter uppercase text-xl">TrainersConnect</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-[240px]">
              Precision-matched training expertise for the digital-first enterprise. India's premier corporate training marketplace.
            </p>
          </div>
          <div>
            <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6">Marketplace</h5>
            <ul className="space-y-4 text-sm font-medium text-slate-300">
              <li><Link href="/trainers" className="hover:text-white transition-colors">Find Trainers</Link></li>
              <li><Link href="/positions" className="hover:text-white transition-colors">Training Mandates</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Post Requirement</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6">Company</h5>
            <ul className="space-y-4 text-sm font-medium text-slate-300">
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">About TrainersConnect</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Enterprise Solutions</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Success Stories</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6">Connect</h5>
            <div className="flex gap-4 mb-6">
              <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">mail</span>
              <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">call</span>
              <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">share</span>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">© 2026 TrainersConnect India. All Rights Reserved.</p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
