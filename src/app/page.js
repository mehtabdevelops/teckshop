import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";

export const dynamic = "force-dynamic"; // always fetch fresh in dev

function priceFmt(n) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(n);
}

export default async function Home() {
  await dbConnect();

  // Use lean for performance
  const docs = await Product.find().lean();

  // Normalize fields for serialization & keys
  const products = docs.map((p) => ({
    ...p,
    _id: p._id.toString(),
    createdAt: p.createdAt ? String(p.createdAt) : null,
    updatedAt: p.updatedAt ? String(p.updatedAt) : null,
    releaseDate: p.releaseDate ? new Date(p.releaseDate).toISOString() : null,
  }));

  return (
    <main className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {products.length === 0 ? (
        <p className="text-gray-600">No products yet. Add some via your admin/tools.</p>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <li key={p._id} className="bg-white rounded-xl shadow p-4">
              {p.imageUrl ? (
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
              ) : null}

              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-black capitalize">{p.category}</div>
              <div className="mt-1">{priceFmt(p.price)}</div>
              <div className="text-xs text-black">Stock: {p.stock ?? 0}</div>

              <Link href={`/products/${p._id}`} className="text-sm underline mt-2 inline-block  text-black">
                Details
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
