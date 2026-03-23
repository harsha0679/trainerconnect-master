export default function RecruiterDashboardLoading() {
  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
         <div className="h-10 w-64 bg-slate-200 animate-pulse"></div>
         <div className="h-12 w-48 bg-slate-200 animate-pulse"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 blueprint-grid">
         {/* KPI Cards */}
         {[1, 2, 3].map((i) => (
           <div key={i} className="bg-white border-2 border-slate-200 p-6 shadow-[4px_4px_0px_#e2e8f0]">
             <div className="h-4 w-24 bg-slate-200 animate-pulse mb-4"></div>
             <div className="h-10 w-16 bg-slate-200 animate-pulse"></div>
           </div>
         ))}
      </div>

      <div className="mt-12">
        <div className="h-8 w-48 bg-slate-200 animate-pulse mb-6"></div>
        <div className="bg-white border-4 border-slate-200 p-6 shadow-[8px_8px_0px_#e2e8f0] h-64 flex flex-col space-y-4">
           <div className="h-12 w-full bg-slate-200 animate-pulse"></div>
           <div className="h-12 w-full bg-slate-200 animate-pulse"></div>
           <div className="h-12 w-full bg-slate-200 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
