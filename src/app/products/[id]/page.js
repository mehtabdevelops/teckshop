import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { notFound } from "next/navigation";

function priceFmt(n) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(n);
}

function titleCase(key = "") {
  return key
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (c) => c.toUpperCase());
}

function isPrimitive(v) {
  return v === null || ["string", "number", "boolean"].includes(typeof v);
}

function RenderSpecs({ data }) {
  if (!data || (typeof data === "object" && Object.keys(data).length === 0)) return null;

  if (Array.isArray(data)) {
    return (
      <ul className="list-disc pl-5 space-y-1 text-blue-300">
        {data.map((item, idx) => (
          <li key={idx}>
            {isPrimitive(item) ? String(item) : <RenderSpecs data={item} />}
          </li>
        ))}
      </ul>
    );
  }

  const entries = Object.entries(data);

  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
      {entries.map(([k, v]) => (
        <div
          key={k}
          className="rounded-lg p-3 bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-pink-900/50 border border-purple-500/30 shadow-md"
        >
          <dt className="text-sm text-pink-300">{titleCase(k)}</dt>
          <dd className="mt-1 text-sm font-medium text-white break-words">
            {isPrimitive(v) ? (
              typeof v === "boolean" ? (v ? "✅ Yes" : "❌ No") : String(v)
            ) : Array.isArray(v) ? (
              <ul className="list-disc pl-4 space-y-1 text-purple-200">
                {v.map((item, idx) => (
                  <li key={idx} className="break-words">
                    {isPrimitive(item) ? String(item) : <RenderSpecs data={item} />}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-2">
                <RenderSpecs data={v} />
              </div>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProductPage({ params }) {
  await dbConnect();

  const product = await Product.findById(params?.id).lean();
  if (!product) return notFound();

  const imageUrl =
    product.imageUrl ||
    "https://via.placeholder.com/800x500.png?text=No+Image";

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 p-4">
      {/* Search Bar */}
      <div className="max-w-lg mx-auto mt-4 mb-8">
        <form action="/" method="GET" className="relative">
          <input
            type="text"
            name="q"
            placeholder="Search products..."
            className="w-full px-5 py-3 rounded-full shadow-lg bg-gradient-to-r from-gray-800 to-gray-700 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-4 py-2 rounded-full shadow transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Product Card */}
      <div className="max-w-4xl mx-auto bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white rounded-2xl shadow-2xl p-5 md:p-8 border border-purple-600/30">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">
            {product.name}
          </h1>
          <Link
            href="/"
            className="text-sm font-medium px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow hover:scale-105 transition-transform"
          >
            ← Back
          </Link>
        </div>

        {imageUrl && (
          <div className="w-full h-64 md:h-80 overflow-hidden rounded-xl mb-6 border border-purple-400/40 shadow-lg">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
            />
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-purple-300 capitalize font-semibold">
              {product.category}
            </p>
            <p className="text-lg">
              Price:{" "}
              <span className="font-bold text-green-400">
                {priceFmt(product.price)}
              </span>
            </p>
            <p className="text-lg">
              Stock:{" "}
              <span
                className={`font-bold ${
                  (product.stock ?? 0) > 0 ? "text-green-300" : "text-red-400"
                }`}
              >
                {product.stock ?? 0}
              </span>
            </p>
            {product.releaseDate && (
              <p className="text-sm text-blue-300">
                Release:{" "}
                {new Date(product.releaseDate).toLocaleDateString("en-CA", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            )}
          </div>

          {product.specifications &&
          Object.keys(product.specifications || {}).length > 0 ? (
            <div>
              <h2 className="text-xl font-bold text-pink-300 mb-3">
                Specifications
              </h2>
              <div className="rounded-xl p-4 bg-gradient-to-br from-gray-900/70 to-gray-800/70 border border-pink-500/30 shadow-inner">
                <RenderSpecs data={product.specifications} />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
