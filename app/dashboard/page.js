import { redirect } from "next/navigation";
import Image from "next/image";
import LogoutButton from "@/components/LogoutButton";
import { getCurrentUser } from "@/lib/auth";

export const metadata = {
  title: "Dashboard | mapnav",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex justify-center">
          <Image
            src="/admin-logo.png"
            alt="Admin Logo"
            width={200}
            height={60}
            priority
          />
        </div>
        <div className="flex items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm text-white/70">
              You’re signed in to mapnav.
            </p>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm text-white/70">Name</div>
            <div className="mt-1 text-lg font-medium">{user.name}</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm text-white/70">Email</div>
            <div className="mt-1 text-lg font-medium">{user.email}</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:col-span-2">
            <div className="text-sm text-white/70">User ID</div>
            <div className="mt-1 font-mono text-sm text-white/90">{user.id}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
