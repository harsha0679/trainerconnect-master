export default function MessagesLoading() {
  return (
    <div className="p-0 md:p-6 lg:p-10 max-w-6xl mx-auto h-full flex flex-col">
      <div className="h-10 w-48 bg-slate-200 animate-pulse mb-8 hidden md:block"></div>

      <div className="bg-white md:border-4 md:border-slate-200 md:shadow-[8px_8px_0px_#e2e8f0] flex-1 flex overflow-hidden min-h-[500px]">
         {/* Sidebar */}
         <div className="w-1/3 border-r-4 border-slate-200 flex flex-col bg-slate-50 hidden md:flex shrink-0">
            <div className="p-4 border-b-4 border-slate-200 bg-white h-14">
               <div className="h-full w-full bg-slate-200 animate-pulse"></div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {[1, 2, 3, 4, 5].map((i) => (
                 <div key={i} className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-200 animate-pulse shrink-0"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-3/4 bg-slate-200 animate-pulse"></div>
                      <div className="h-3 w-1/2 bg-slate-200 animate-pulse"></div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
         
         {/* Active Thread */}
         <div className="flex-1 bg-background flex flex-col relative w-full h-full">
            {/* Thread Header */}
            <div className="h-20 border-b-4 border-slate-200 bg-white flex items-center justify-between px-6 shrink-0 z-10">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 animate-pulse hidden md:block"></div>
                  <div className="space-y-2">
                    <div className="h-5 w-32 bg-slate-200 animate-pulse"></div>
                    <div className="h-3 w-20 bg-slate-200 animate-pulse"></div>
                  </div>
               </div>
               <div className="h-8 w-24 bg-slate-200 animate-pulse hidden sm:block"></div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
               {[...Array(4)].map((_, idx) => (
                 <div key={idx} className={`flex gap-4 max-w-[80%] ${idx % 2 === 0 ? '' : 'ml-auto flex-row-reverse'}`}>
                   <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse shrink-0 hidden sm:block"></div>
                   <div className="space-y-2">
                     <div className={`h-16 w-64 bg-slate-200 animate-pulse ${idx % 2 === 0 ? '' : 'ml-auto'}`}></div>
                     <div className={`h-2 w-12 bg-slate-200 animate-pulse ${idx % 2 === 0 ? '' : 'ml-auto'}`}></div>
                   </div>
                 </div>
               ))}
            </div>

            {/* Input Area */}
            <div className="p-3 md:p-4 bg-white border-t-4 border-slate-200 shrink-0 h-20">
               <div className="h-full w-full bg-slate-200 animate-pulse"></div>
            </div>
         </div>
      </div>
    </div>
  );
}
