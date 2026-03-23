import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center min-h-[60vh]">
        <h1 className="text-6xl font-black text-primary mb-4 drop-shadow-[4px_4px_0px_#0f172a]">404</h1>
        <h2 className="text-3xl font-bold uppercase tracking-tight text-foreground mb-6">Page Not Found</h2>
        <p className="text-on-surface-variant font-medium max-w-md mb-8">
          The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
        </p>
        <Link 
          href="/" 
          className="bg-primary text-white font-bold uppercase tracking-widest px-8 py-4 border-2 border-foreground shadow-solid hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#0f172a] transition-all"
        >
          Return Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
