export const metadata = {
  title: "Terms of Service | TrainerConnectMVP",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <div className="mb-12 border-b-4 border-foreground pb-8">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-4">Terms of Service</h1>
        <p className="text-on-surface-variant text-lg font-medium">Last updated: March 2026</p>
      </div>
      <div className="prose prose-lg max-w-none text-on-surface">
        <p className="font-bold border-l-4 border-primary pl-4 mb-8">
          This is a placeholder page for the MVP. Official Terms of Service will be provided in a later release.
        </p>
        <h2>1. Introduction</h2>
        <p>Welcome to TrainerConnectMVP. By using our services, you agree to these placeholder terms.</p>
        <h2>2. User Content</h2>
        <p>You retain your rights to any content you submit, post or display on or through the Services.</p>
        <h2>3. Prohibited Conduct</h2>
        <p>Users are expected to maintain professional behavior commensurate with corporate training environments.</p>
      </div>
    </div>
  );
}
