export const metadata = {
  title: "Forgot Password | TrainerConnectMVP",
  description: "Reset your TrainerConnectMVP password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="w-full max-w-md mx-auto relative z-10 p-6 md:p-8 border-4 border-foreground bg-white shadow-outline-solid mt-12 mb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase tracking-tight text-foreground mb-2">Forgot Password</h1>
        <p className="text-on-surface-variant text-sm font-medium">
          Password reset functionality is not yet available in this MVP preview.
        </p>
      </div>
      <div className="bg-surface-variant p-4 text-sm font-medium border-2 border-foreground">
        Please contact support or sign in using Google if you previously connected your account.
      </div>
    </div>
  );
}
