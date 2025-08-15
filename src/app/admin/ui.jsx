"use client";
import { useState } from "react";

/**
 * Client-side component for the admin dashboard.
 * Allows admin users to create and delete products.
 */
export default function AdminUI({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts || []);
  const [form, setForm] = useState({
    name: "",
    category: "phones",
    price: "",
    stock: "",
  });
  const [busy, setBusy] = useState(false);

  async function addProduct() {
    setBusy(true);
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
      }),
    });
    setBusy(false);
    if (!res.ok) {
      alert("Create failed");
      return;
    }
    const created = await res.json();
    setProducts([created, ...products]);
    setForm({ name: "", category: "phones", price: "", stock: "" });
  }

  async function delProduct(id) {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (!res.ok) {
      alert("Delete failed");
      return;
    }
    setProducts(products.filter((p) => p._id !== id));
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 p-4 space-y-6 text-white">
      {/* Add Product Section */}
      <section className="bg-gradient-to-br from-purple-900/60 via-gray-900 to-black p-6 rounded-2xl shadow-2xl border border-purple-500/30">
        <h2 className="text-2xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
          Add Product
        </h2>
        <div className="grid sm:grid-cols-4 gap-3">
          <input
            className="border border-gray-600 p-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <select
            className="border border-gray-600 p-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="phones">Phones</option>
            <option value="laptops">Laptops</option>
            <option value="accessories">Accessories</option>
          </select>
          <input
            className="border border-gray-600 p-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className="border border-gray-600 p-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />
        </div>
        <button
          disabled={busy}
          onClick={addProduct}
          className="mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 transition disabled:opacity-60"
        >
          {busy ? "Saving..." : "Create"}
        </button>
      </section>

      {/* All Products Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-950 to-black p-6 rounded-2xl shadow-2xl border border-purple-500/30">
        <h2 className="text-2xl font-extrabold mb-4 text-purple-300">
          All Products
        </h2>
        <ul className="divide-y divide-gray-700">
          {products.map((p) => (
            <li
              key={p._id}
              className="py-3 flex items-center justify-between hover:bg-gray-800/40 px-2 rounded-lg transition"
            >
              <div>
                <div className="font-semibold text-white">{p.name}</div>
                <div className="text-sm text-gray-400">
                  ${p.price} · {p.category} · stock {p.stock ?? 0}
                </div>
              </div>
              <button
                onClick={() => delProduct(p._id)}
                className="px-3 py-1 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white hover:opacity-90 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
