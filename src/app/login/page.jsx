"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * Client-side login page using NextAuth credentials provider.
 */
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const router = useRouter();
  const params = useSearchParams();
  const from = params.get("from") || "/";

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl: from,
    });
    if (res?.error) setErr(res.error);
    else router.push(from);
  }

  return (
    <main className="min-h-screen grid place-items-center p-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm space-y-3 bg-black p-6 rounded-xl shadow"
      >
        <h1 className="text-xl font-semibold">Log in</h1>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full border p-2 rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full p-2 rounded bg-black text-white">Sign in</button>
        <a className="text-sm underline" href="/signup">
          Create an account
        </a>
      </form>
    </main>
  );
}