import Link from "next/link";
import { db } from "@/db";
import { messages, users } from "@/db/schema";
import { eq, asc, ne } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { sendMessageAction } from "@/actions/message";
import { redirect } from "next/navigation";
import { format } from "date-fns";

export const metadata = { title: "Conversation | TrainersConnect" };

export default async function MessageThreadPage({ params }: { params: Promise<{ threadId: string }> | { threadId: string } }) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const threadId = resolvedParams.threadId;

  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  // Fetch messages for this thread
  const threadMessages = await db.query.messages.findMany({
    where: eq(messages.threadId, threadId),
    orderBy: [asc(messages.sentAt)],
    with: {
       sender: {
          columns: {
             id: true,
             name: true,
             avatarUrl: true,
             role: true
          }
       }
    }
  });

  if (threadMessages.length === 0) {
     return <div className="p-10 text-center font-bold">Thread not found or empty.</div>;
  }

  // Find the 'other' person in the thread to get their details
  const currentUserId = session.user.id;
  const otherPersonMessage = threadMessages.find(m => m.senderId !== currentUserId);
  const otherPerson: any = otherPersonMessage ? otherPersonMessage.sender : null;
  const receiverId = otherPerson ? otherPerson.id : (threadMessages[0].receiverId === currentUserId ? threadMessages[0].senderId : threadMessages[0].receiverId);

  return (
    <div className="p-0 md:p-6 lg:p-10 max-w-6xl mx-auto h-full flex flex-col">
      <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-8 hidden md:block">Messages</h1>

      <div className="bg-background md:bg-white border-0 md:border-4 md:border-foreground md:shadow-[8px_8px_0px_#0f46bd] flex-1 flex overflow-hidden min-h-[500px]">
         {/* Threads List Sidebar - MVP Hidden */}
         <div className="w-1/3 border-r-4 border-foreground flex flex-col bg-slate-50 hidden md:flex shrink-0">
            <div className="p-4 border-b-4 border-outline bg-white flex items-center">
               <span className="material-symbols-outlined text-foreground mr-2">search</span>
               <input type="text" placeholder="Search..." className="w-full text-sm font-bold bg-transparent outline-none border-none" />
            </div>
            <div className="flex-1 overflow-y-auto p-4 text-center text-sm font-bold text-on-surface-variant">
               [Sidebar Disabled for MVP]
            </div>
         </div>
         
         {/* Active Thread */}
         <div className="flex-1 bg-background flex flex-col relative w-full h-full">
            {/* Thread Header */}
            <div className="h-20 border-b-4 border-foreground bg-white flex items-center justify-between px-6 shrink-0 z-10 shadow-[0px_4px_0px_#0f172a]">
               <div className="flex items-center gap-4">
                  <Link href="/messages" className="md:hidden">
                    <span className="material-symbols-outlined text-foreground">arrow_back</span>
                  </Link>
                  <div>
                    <h2 className="text-lg font-black uppercase tracking-tight text-foreground leading-none">{otherPerson?.name || 'Unknown User'}</h2>
                    <p className="text-[10px] font-bold text-secondary uppercase tracking-widest mt-1 capitalize">{otherPerson?.role || ""}</p>
                  </div>
               </div>
               <button className="bg-white border-2 border-foreground text-foreground px-4 py-2 font-black uppercase tracking-widest text-[10px] hover:bg-foreground hover:text-white transition-colors shadow-[2px_2px_0px_#0f172a] hidden sm:block">
                  View Profile
               </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 blueprint-grid">
               {threadMessages.map((msg: any) => {
                  const isIncoming = msg.senderId !== currentUserId;
                  return isIncoming ? (
                     <div key={msg.id} className="flex gap-4 max-w-[90%] md:max-w-[80%]">
                       <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-foreground shrink-0 hidden sm:block overflow-hidden">
                          {msg.sender?.avatarUrl && <img src={msg.sender.avatarUrl} alt="avatar" className="w-full h-full object-cover" />}
                       </div>
                       <div>
                         <div className="bg-white border-2 border-foreground p-4 shadow-[4px_4px_0px_#0f172a]">
                           <p className="text-sm font-medium text-foreground leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                         </div>
                         <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mt-2 block">{format(new Date(msg.sentAt), 'hh:mm a')}</span>
                       </div>
                     </div>
                  ) : (
                     <div key={msg.id} className="flex gap-4 max-w-[90%] md:max-w-[80%] ml-auto flex-row-reverse">
                       <div className="w-8 h-8 rounded-full bg-primary border-2 border-foreground shrink-0 hidden sm:flex items-center justify-center text-white"><span className="material-symbols-outlined text-xs">person</span></div>
                       <div>
                         <div className="bg-primary border-2 border-foreground p-4 shadow-[4px_4px_0px_#0f172a] text-white">
                           <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                         </div>
                         <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mt-2 block text-right">{format(new Date(msg.sentAt), 'hh:mm a')}</span>
                       </div>
                     </div>
                  );
               })}
            </div>

            {/* Input Area */}
            <div className="p-3 md:p-4 bg-white border-t-4 border-foreground shrink-0 relative z-10">
               <form action={async (formData) => {
                 "use server";
                 await sendMessageAction(formData);
               }} className="flex gap-2 md:gap-3">
                 <input type="hidden" name="threadId" value={threadId} />
                 <input type="hidden" name="receiverId" value={receiverId} />
                 <input type="hidden" name="linkedPositionId" value={threadMessages[0]?.linkedPositionId || ''} />
                 
                 <button type="button" className="w-12 h-12 bg-background border-2 border-outline flex items-center justify-center shrink-0 hover:border-foreground hover:text-primary transition-colors">
                   <span className="material-symbols-outlined">attach_file</span>
                 </button>
                 <textarea 
                   name="content"
                   required
                   placeholder="Type your message..." 
                   className="flex-1 bg-background border-2 border-foreground p-3 text-sm font-medium resize-none focus:outline-none focus:ring-0 focus:border-primary"
                   rows={1}
                 ></textarea>
                 <button type="submit" className="w-12 h-12 bg-primary text-white border-2 border-foreground flex items-center justify-center shrink-0 shadow-[4px_4px_0px_#0f172a] hover:translate-x-[2px] hover:translate-y-[2px] transition-all hover:shadow-[2px_2px_0px_#0f172a]">
                   <span className="material-symbols-outlined">send</span>
                 </button>
               </form>
            </div>
         </div>
      </div>
    </div>
  );
}
