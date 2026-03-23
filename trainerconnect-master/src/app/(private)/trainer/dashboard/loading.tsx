export default function TrainerDashboardLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
         <div className="h-10 w-64 bg-slate-200 animate-pulse"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 blueprint-grid">
         {/* KPI Cards */}
         {[1, 2, 3].map((i) => (
           <div key={i} className="bg-white border-2 border-slate-200 p-6 h-32 flex flex-col justify-between">
             <div className="h-4 w-24 bg-slate-200 animate-pulse"></div>
             <div className="h-10 w-16 bg-slate-200 animate-pulse"></div>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-6">
            <div className="h-8 w-48 bg-slate-200 animate-pulse"></div>
            <div className="bg-white border-4 border-slate-200 p-6 h-64 shadow-[8px_8px_0px_#e2e8f0]">
               <div className="h-6 w-1/3 bg-slate-200 animate-pulse mb-6"></div>
               <div className="space-y-4">
                 <div className="h-4 w-full bg-slate-200 animate-pulse"></div>
                 <div className="h-4 w-full bg-slate-200 animate-pulse"></div>
                 <div className="h-4 w-3/4 bg-slate-200 animate-pulse"></div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
