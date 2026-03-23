import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md bg-surface p-8 border border-outline shadow-solid relative">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
