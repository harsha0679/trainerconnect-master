import Link from "next/link";
export const metadata = { title: "Settings | TrainersConnect" };

export default function SettingsPage() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-8">Settings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Link href="/settings/account" className="bg-white border-4 border-foreground shadow-[6px_6px_0px_#0f172a] p-8 hover:shadow-[4px_4px_0px_#0f46bd] hover:border-primary transition-all group">
            <span className="material-symbols-outlined text-4xl text-foreground mb-4 group-hover:text-primary transition-colors">manage_accounts</span>
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground mb-2">Account Details</h2>
            <p className="text-sm font-medium text-on-surface-variant">Update your email, password, and security preferences.</p>
         </Link>

         <Link href="/settings/billing" className="bg-white border-4 border-foreground shadow-[6px_6px_0px_#0f172a] p-8 hover:shadow-[4px_4px_0px_#0f46bd] hover:border-primary transition-all group">
            <span className="material-symbols-outlined text-4xl text-foreground mb-4 group-hover:text-primary transition-colors">payments</span>
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground mb-2">Billing & Invoices</h2>
            <p className="text-sm font-medium text-on-surface-variant">Manage bank accounts, GST details, and payout history.</p>
         </Link>

         <Link href="/settings/notifications" className="bg-white border-4 border-foreground shadow-[6px_6px_0px_#0f172a] p-8 hover:shadow-[4px_4px_0px_#0f46bd] hover:border-primary transition-all group">
            <span className="material-symbols-outlined text-4xl text-foreground mb-4 group-hover:text-primary transition-colors">notifications_active</span>
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground mb-2">Notification Preferences</h2>
            <p className="text-sm font-medium text-on-surface-variant">Configure email alerts and in-app notifications.</p>
         </Link>
      </div>
    </div>
  );
}
