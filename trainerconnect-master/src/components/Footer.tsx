import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-foreground text-white pt-20 pb-10 border-t-8 border-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-sm"></div>
              <span className="text-2xl font-black tracking-tighter uppercase text-white">
                Trainers<span className="text-primary">Connect</span>
              </span>
            </Link>
            <p className="text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
              The premier marketplace connecting enterprise L&D teams with elite, verified technical trainers globally.
            </p>
          </div>
          
          <div>
            <h4 className="font-black uppercase tracking-widest text-[#94a3b8] text-[10px] mb-6 border-b border-slate-700 pb-2">Platform</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-300">
               <li><Link href="/positions" className="hover:text-primary transition-colors">Browse Mandates</Link></li>
               <li><Link href="/trainers" className="hover:text-primary transition-colors">Hire Trainers</Link></li>
               <li><Link href="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-[#94a3b8] text-[10px] mb-6 border-b border-slate-700 pb-2">Support</h4>
            <ul className="space-y-4 text-xs font-bold text-slate-300">
               <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
               <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
               <li><Link href="/terms" className="hover:text-primary transition-colors">Trust & Safety</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-500">
          <p>© {new Date().getFullYear()} TrainersConnect. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
