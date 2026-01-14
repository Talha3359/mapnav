import { redirect } from "next/navigation";
import Image from "next/image";
import { prisma, ensureDbInitialized } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/adminAuth";

export const metadata = {
  title: "Admin dashboard | mapnav",
};

export default async function AdminDashboardPage() {
  await ensureDbInitialized();

  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const users = await prisma.user.findMany({
    orderBy: { created_at: "desc" },
    select: { id: true, name: true, email: true, created_at: true },
  });

  const payments = await prisma.payment.findMany({
    orderBy: { created_at: "desc" },
    take: 100,
  });

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex justify-center">
          <div className="rounded-lg bg-white p-4">
            <Image
              src="/admin-logo.png"
              alt="Admin Logo"
              width={200}
              height={60}
              priority
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Admin dashboard</h1>
            <p className="mt-1 text-sm text-white/70">Signed in as {admin.email}</p>
          </div>
          <form action="/api/admin/logout" method="post">
            <button className="rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
              Logout
            </button>
          </form>
        </div>

        <div className="mt-10 grid gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-lg font-semibold">Users</div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-white/70">
                  <tr>
                    <th className="py-2 pr-4">ID</th>
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2 pr-4">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-t border-white/10">
                      <td className="py-2 pr-4 text-white/90">{u.id}</td>
                      <td className="py-2 pr-4 text-white/90">{u.name}</td>
                      <td className="py-2 pr-4 text-white/90">{u.email}</td>
                      <td className="py-2 pr-4 text-white/70">
                        {new Date(u.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-lg font-semibold">Payment records</div>
            <p className="mt-2 text-sm text-white/70">
              These records are created when a Stripe Checkout session is created.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-white/70">
                  <tr>
                    <th className="py-2 pr-4">Created</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Plan</th>
                    <th className="py-2 pr-4">Mode</th>
                    <th className="py-2 pr-4">User Email</th>
                    <th className="py-2 pr-4">Amount</th>
                    <th className="py-2 pr-4">Currency</th>
                    <th className="py-2 pr-4">Stripe Session</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id} className="border-t border-white/10">
                      <td className="py-2 pr-4 text-white/70">
                        {new Date(p.created_at).toLocaleString()}
                      </td>
                      <td className="py-2 pr-4 text-white/90">{p.status}</td>
                      <td className="py-2 pr-4 text-white/90">{p.plan_id}</td>
                      <td className="py-2 pr-4 text-white/70">{p.mode}</td>
                      <td className="py-2 pr-4 text-white/90">{p.user_email || "—"}</td>
                      <td className="py-2 pr-4 text-white/90">
                        {typeof p.amount === "number" ? `$${(p.amount / 100).toFixed(2)}` : "—"}
                      </td>
                      <td className="py-2 pr-4 text-white/70">{p.currency || "—"}</td>
                      <td className="py-2 pr-4 font-mono text-xs text-white/70">
                        {p.stripe_session_id}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
