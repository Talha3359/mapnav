import AdminAuthForm from "@/components/AdminAuthForm";

export const metadata = {
  title: "Admin login | mapnav",
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12">
        <div className="mb-10">
          <a href="/" className="inline-flex items-center gap-2 text-white">
            <span className="text-lg font-semibold tracking-tight">mapnav</span>
            <span className="text-white/50">tech</span>
          </a>
        </div>
        <AdminAuthForm />
      </div>
    </div>
  );
}
