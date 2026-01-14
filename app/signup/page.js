import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Sign up | mapnav",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12">
        <div className="mb-10">
          <a href="/" className="inline-flex items-center gap-2 text-white">
            <span className="text-lg font-semibold tracking-tight">mapnav</span>
            <span className="text-white/50">tech</span>
          </a>
        </div>
        <AuthForm mode="signup" />
      </div>
    </div>
  );
}
