import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-outline">
      <div className="flex justify-between items-center w-full px-5 py-4 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">grid_view</span>
          <Link href="/" className="text-primary font-black tracking-tighter uppercase text-xl">
            TrainersConnect
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/trainers" className="text-foreground font-semibold text-sm hover:text-primary transition-colors">
            Hire Trainers
          </Link>
          <Link href="/positions" className="text-foreground font-semibold text-sm hover:text-primary transition-colors">
            Training Jobs
          </Link>
          <Link href="/how-it-works" className="text-foreground font-semibold text-sm hover:text-primary transition-colors">
            How It Works
          </Link>
          
          {session?.user ? (
            <Link 
              href={`/${(session.user as any).role || 'select-role'}/dashboard`}
              className="bg-primary text-primary-foreground px-6 py-2.5 text-xs font-bold uppercase tracking-widest shadow-solid shadow-solid-hover"
            >
              Dashboard
            </Link>
          ) : (
            <Link 
              href="/login"
              className="bg-primary text-primary-foreground px-6 py-2.5 text-xs font-bold uppercase tracking-widest shadow-solid shadow-solid-hover"
            >
              Post Requirement
            </Link>
          )}
        </nav>
        
        <div className="md:hidden">
          <span className="material-symbols-outlined text-foreground">menu</span>
        </div>
      </div>
    </header>
  );
}
