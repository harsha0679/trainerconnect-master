import Link from 'next/link';
import { auth, signOut } from '@/lib/auth';
import { redirect } from 'next/navigation';
import PrivateNav from '@/components/layout/PrivateNav';

export default async function PrivateLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  
  const role = (session.user as any).role || 'trainer';
  
  // Create a server action callback for logout
  const handleLogout = async () => {
    "use server";
    await signOut({ redirectTo: "/" });
  };

  return (
    <div className="flex min-h-screen bg-background relative font-sans">
       
       {/* Responsive Sidebar Injection */}
       <PrivateNav role={role} logoutAction={handleLogout} />
       
       {/* Main Content */}
       <div className="flex-1 flex flex-col w-full">
          <main className="flex-1 w-full blueprint-grid bg-background pt-14 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0 md:pt-0 lg:p-4">
             {children}
          </main>
       </div>
    </div>
  );
}
