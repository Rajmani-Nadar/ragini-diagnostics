"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { theme } from "@/lib/theme";
export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (
      data.get("email") === "admin@raginidiagnostics.in" &&
      data.get("password") === "ragini-demo"
    ) {
      document.cookie = "ragini_admin_session=demo; path=/; max-age=3600";
      router.push("/admin/dashboard");
    } else setError("Use the demo credentials provided below.");
  };
  return (
    <main className="grid min-h-screen place-items-center bg-[#eef6ff] p-5">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-[32px] bg-white p-8 shadow-xl"
      >
        <div className="text-sm font-extrabold text-blue-600">
          Ragini Diagnostics / Admin
        </div>
        <h1 className="mt-4 text-3xl font-extrabold">Welcome back.</h1>
        <p className="mt-2 text-sm text-slate-500">
          Demo access: admin@raginidiagnostics.in / ragini-demo
        </p>
        <label className="mt-8 block text-xs font-bold">
          Email
          <input
            name="email"
            type="email"
            required
            className={`${theme.components.input} mt-2`}
            defaultValue="admin@raginidiagnostics.in"
          />
        </label>
        <label className="mt-4 block text-xs font-bold">
          Password
          <input
            name="password"
            type="password"
            required
            className={`${theme.components.input} mt-2`}
          />
        </label>
        {error && (
          <p role="alert" className="mt-3 text-xs font-semibold text-rose-600">
            {error}
          </p>
        )}
        <button
          className={`${theme.components.button.base} ${theme.components.button.primary} mt-6 w-full`}
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
