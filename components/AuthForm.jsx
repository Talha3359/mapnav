"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const title = useMemo(
    () => (isSignup ? "Create your mapnav account" : "Log in to mapnav"),
    [isSignup]
  );

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setFormError("");
    setFieldErrors({});

    try {
      const res = await fetch(`/api/auth/${isSignup ? "signup" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isSignup ? { name, email, password } : { email, password }
          ),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data?.message || "Something went wrong");
        return;
      }

      router.replace("/dashboard");
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur">
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-sm text-white/70">
          {isSignup
            ? "Start building location experiences with mapnav."
            : "Welcome back. Continue where you left off."}
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          {isSignup ? (
            <div>
              <label className="text-sm text-white/80">Name</label>
              <input
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-white/30"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
              {fieldErrors?.name?.[0] ? (
                <div className="mt-1 text-xs text-red-300">
                  {fieldErrors.name[0]}
                </div>
              ) : null}
            </div>
          ) : null}

          <div>
            <label className="text-sm text-white/80">Email</label>
            <input
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-white/30"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
            />
            {fieldErrors?.email?.[0] ? (
              <div className="mt-1 text-xs text-red-300">
                {fieldErrors.email[0]}
              </div>
            ) : null}
          </div>

          <div>
            <label className="text-sm text-white/80">Password</label>
            <input
              type="password"
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-white/30"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isSignup ? "new-password" : "current-password"}
            />
            {fieldErrors?.password?.[0] ? (
              <div className="mt-1 text-xs text-red-300">
                {fieldErrors.password[0]}
              </div>
            ) : null}
          </div>

          {formError ? (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {formError}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90 disabled:opacity-60"
          >
            {loading ? "Please wait…" : isSignup ? "Create account" : "Log in"}
          </button>

          <div className="text-center text-sm text-white/70">
            {isSignup ? (
              <a className="underline hover:text-white" href="/login">
                Already have an account? Log in
              </a>
            ) : (
              <a className="underline hover:text-white" href="/signup">
                New to mapnav? Create an account
              </a>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
