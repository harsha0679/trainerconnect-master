export const metadata = {
  title: "Privacy Policy | TrainerConnectMVP",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <div className="mb-12 border-b-4 border-foreground pb-8">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-4">Privacy Policy</h1>
        <p className="text-on-surface-variant text-lg font-medium">Last updated: March 2026</p>
      </div>
      <div className="prose prose-lg max-w-none text-on-surface">
        <p className="font-bold border-l-4 border-primary pl-4 mb-8">
          This is a placeholder privacy policy for the MVP. Official Privacy documentation will be provided in a later release.
        </p>
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us when organizing your profile and applications.</p>
        <h2>2. How We Use Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services, particularly matching trainers with opportunities.</p>
        <h2>3. Information Sharing</h2>
        <p>We share profile information publicly as described in our platform functionality, and with recruiters when you apply for positions.</p>
      </div>
    </div>
  );
}
