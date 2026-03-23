import Link from "next/link";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { messages, users } from "@/db/schema";
import { eq, or, desc, sql } from "drizzle-orm";

export const metadata = { title: "Messages | TrainersConnect" };

export default async function MessagesPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  // Get distinct threads for the current user (as sender OR receiver)
  const userMessages = await db.query.messages.findMany({
    where: or(
      eq(messages.senderId, session.user.id),
      eq(messages.receiverId, session.user.id)
    ),
    with: {
      sender: true,
      receiver: true,
      linkedPosition: true
    },
    orderBy: [desc(messages.sentAt)]
  });

  // Group by threadId and get latest message per thread
  const threadMap = new Map<string, typeof userMessages[0]>();
  const unreadMap = new Map<string, number>();
  for (const msg of userMessages) {
    if (!threadMap.has(msg.threadId)) {
      threadMap.set(msg.threadId, msg);
    }
    if (!msg.isRead && msg.receiverId === session.user.id) {
      unreadMap.set(msg.threadId, (unreadMap.get(msg.threadId) || 0) + 1);
    }
  }
  const threads = Array.from(threadMap.values());

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-8">Messages</h1>

      <div className="bg-white border-4 border-foreground shadow-[8px_8px_0px_#0f46bd] flex-1 flex overflow-hidden min-h-[500px]">
         {/* Threads List Sidebar */}
         <div className="w-1/3 border-r-2 border-outline flex flex-col bg-slate-50">
            <div className="p-4 border-b-2 border-outline bg-white flex items-center focus-within:border-primary">
               <span className="material-symbols-outlined text-on-surface-variant mr-2">search</span>
               <input type="text" placeholder="Search messages..." className="w-full text-sm font-medium bg-transparent outline-none border-none focus:ring-0" />
            </div>
            <div className="flex-1 overflow-y-auto">
               {threads.length === 0 && (
                  <div className="p-8 text-center text-sm font-medium text-on-surface-variant">
                     No conversations yet.
                  </div>
               )}
               {threads.map((msg) => {
                  const otherUser = msg.senderId === session.user!.id ? msg.receiver : msg.sender;
                  const unread = unreadMap.get(msg.threadId) || 0;
                  return (
                     <Link href={`/messages/${msg.threadId}`} key={msg.threadId} className={`block p-4 border-b border-outline hover:bg-white transition-colors cursor-pointer relative ${unread > 0 ? 'border-l-4 border-l-primary bg-white' : ''}`}>
                        <div className="flex justify-between items-start mb-1">
                           <span className={`${unread > 0 ? 'font-black' : 'font-bold'} text-sm uppercase tracking-tight text-foreground`}>{otherUser?.name || 'Unknown'}</span>
                           <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{new Date(msg.sentAt).toLocaleDateString()}</span>
                        </div>
                        {msg.linkedPosition && (
                           <p className="text-xs font-bold text-foreground mb-1">RE: {msg.linkedPosition.title}</p>
                        )}
                        <p className="text-xs font-medium text-on-surface-variant line-clamp-1">{msg.content}</p>
                        {unread > 0 && (
                           <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-primary rounded-full"></span>
                        )}
                     </Link>
                  );
               })}
            </div>
         </div>
         
         {/* Blank State (when no thread selected) */}
         <div className="flex-1 bg-white flex flex-col items-center justify-center p-8 text-center">
            <span className="material-symbols-outlined text-6xl text-outline mb-4">forum</span>
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground mb-2">Select a Thread</h2>
            <p className="text-sm font-medium text-on-surface-variant">Choose an existing conversation to start messaging.</p>
         </div>
      </div>
    </div>
  );
}
