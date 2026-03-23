import { auth } from "@/lib/auth";
import { db } from "@/db";
import { notifications } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { formatDistanceToNow } from "date-fns";
import { markAllNotificationsReadAction } from "@/actions/notification";
import Link from "next/link";

export const metadata = { title: "Notifications | TrainersConnect" };

export default function NotificationsPage() {
  return <NotificationsList />;
}

async function NotificationsList() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const data = await db.query.notifications.findMany({
    where: eq(notifications.userId, session.user.id),
    orderBy: [desc(notifications.createdAt)],
  });

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
         <h1 className="text-3xl font-black uppercase tracking-tight text-foreground">Notifications</h1>
         <form action={markAllNotificationsReadAction}>
           <button type="submit" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary">
             Mark all as read
           </button>
         </form>
      </div>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f172a]">
        {data.length === 0 ? (
           <div className="p-10 text-center font-bold text-on-surface-variant">No notifications yet.</div>
        ) : (
           data.map((n) => {
             const icon = n.type === 'message' ? 'chat' : n.type === 'status_change' ? 'assignment_turned_in' : 'notifications';
             return (
               <Link 
                  href={n.actionUrl || "#"} 
                  key={n.id} 
                  className={`border-b-2 border-outline last:border-0 p-6 flex gap-4 transition-colors ${n.isRead ? 'opacity-60 hover:opacity-100 hover:bg-slate-50' : 'bg-primary/5 hover:bg-primary/10'}`}
               >
                 <div className={`w-10 h-10 border-2 flex items-center justify-center flex-shrink-0 ${n.isRead ? 'bg-slate-100 border-outline' : 'bg-white border-primary'}`}>
                   <span className={`material-symbols-outlined text-xl ${n.isRead ? 'text-on-surface-variant' : 'text-primary'}`}>{icon}</span>
                 </div>
                 <div>
                   <p className="text-sm font-bold text-foreground mb-1">{n.body || n.title}</p>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                     {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                   </span>
                 </div>
               </Link>
             )
           })
        )}
      </div>
    </div>
  );
}
