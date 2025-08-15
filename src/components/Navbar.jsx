"use client";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { data: session } = useSession();
  const role = session?.user?.role;
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <header className="border-b shadow-md bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 text-white">
      <nav className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 p-3">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-xl tracking-wide hover:text-yellow-300 transition"
        >
          Techstore
        </Link>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex items-center border border-white/30 rounded-full overflow-hidden shadow-md bg-white/10 backdrop-blur-sm"
        >
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-1 w-40 sm:w-64 outline-none text-sm bg-transparent text-white placeholder-white/70"
          />
          <button
            type="submit"
            className="bg-white text-black px-4 py-1 font-semibold hover:bg-yellow-300 transition"
          >
            🔍
          </button>
        </form>

        {/* Nav Links + Auth */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="hover:text-white transition font-medium"
          >
            Products
          </Link>
          {role === "admin" && (
            <Link
              href="/admin"
              className="hover:text-yellow-300 transition font-medium"
            >
              Admin
            </Link>
          )}
          {!session ? (
            <button
              onClick={() => signIn()}
              className="px-4 py-1 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
            >
              Login
            </button>
          ) : (
            <button
              onClick={() => signOut()}
              className="px-4 py-1 rounded-full border border-white/50 hover:bg-white/20 transition"
            >
              Logout
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
