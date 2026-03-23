export const metadata = {
  title: "Saved Mandates | TrainerConnectMVP",
};

export default function SavedPositionsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 p-4 md:p-8">
      <div className="border-b-4 border-foreground pb-6">
        <h1 className="text-3xl font-black uppercase tracking-widest text-foreground">Saved Mandates</h1>
        <p className="text-on-surface-variant font-medium mt-2">
          Your bookmarked training opportunities.
        </p>
      </div>
      
      <div className="bg-surface-variant p-12 text-center border-4 border-foreground shadow-[8px_8px_0px_#0f172a]">
        <span className="material-symbols-outlined text-6xl text-primary mb-4 block">bookmark</span>
        <h2 className="text-2xl font-black uppercase text-foreground mb-4">Coming Soon</h2>
        <p className="text-on-surface-variant max-w-md mx-auto">
          The ability to save and revisit mandates is currently in development for the next MVP phase.
        </p>
      </div>
    </div>
  );
}
