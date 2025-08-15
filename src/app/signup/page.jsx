"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      try {
        const data = await res.json();
        setErr(data.error || "Signup failed");
      } catch {
        setErr("Signup failed");
      }
      return;
    }
    router.push("/login");
  }

  return (
    <main className="min-h-screen grid place-items-center p-4 bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm space-y-4 bg-gradient-to-br from-purple-900 via-gray-900 to-black p-6 rounded-2xl shadow-2xl border border-purple-500/30"
      >
        <h1 className="text-2xl font-extrabold text-center bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Sign up
        </h1>
        {err && <p className="text-sm text-red-400 text-center">{err}</p>}

        <input
          className="w-full border border-gray-600 p-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full border border-gray-600 p-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full border border-gray-600 p-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full p-2 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white font-semibold shadow-lg hover:opacity-90 transition">
          Create account
        </button>
      </form>
    </main>
  );
}
