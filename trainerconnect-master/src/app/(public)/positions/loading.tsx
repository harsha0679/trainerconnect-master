export default function PositionsLoading() {
  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Main Content Area Skeleton */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-end">
              <div>
                <div className="h-4 w-24 bg-slate-200 animate-pulse mb-2"></div>
                <div className="h-8 w-64 bg-slate-200 animate-pulse"></div>
              </div>
            </div>

            {/* Position Cards Skeleton */}
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white border-4 border-slate-200 p-6 shadow-[8px_8px_0px_#e2e8f0]">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex-1">
                      <div className="h-6 w-3/4 bg-slate-200 animate-pulse mb-3"></div>
                      <div className="h-4 w-1/2 bg-slate-200 animate-pulse"></div>
                    </div>
                    <div className="h-10 w-24 bg-slate-200 animate-pulse hidden sm:block"></div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="h-6 w-20 bg-slate-200 animate-pulse"></div>
                    <div className="h-6 w-24 bg-slate-200 animate-pulse"></div>
                    <div className="h-6 w-32 bg-slate-200 animate-pulse"></div>
                  </div>
                  
                  <div className="border-t-2 border-slate-100 pt-4 flex justify-between">
                    <div className="h-4 w-32 bg-slate-200 animate-pulse"></div>
                    <div className="h-4 w-20 bg-slate-200 animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
