export default function NotificationsLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
         <div className="h-10 w-48 bg-slate-200 animate-pulse"></div>
         <div className="h-4 w-24 bg-slate-200 animate-pulse"></div>
      </div>

      <div className="bg-white border-4 border-slate-200 shadow-[8px_8px_0px_#e2e8f0]">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="border-b-2 border-slate-100 last:border-0 p-6 flex gap-4">
             <div className="w-10 h-10 bg-slate-200 animate-pulse flex-shrink-0"></div>
             <div className="flex-1 space-y-3">
               <div className="h-4 w-3/4 bg-slate-200 animate-pulse"></div>
               <div className="h-3 w-24 bg-slate-200 animate-pulse"></div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
