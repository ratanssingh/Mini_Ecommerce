// app/page.jsx
import Link from "next/link";
import { JSON_SERVER } from "@/lib/api";

// Fetch featured products with ISR (SSG + revalidate)
async function getFeaturedProducts() {
  const res = await fetch(`${JSON_SERVER}/products?_sort=rating&_order=desc&_limit=3`, {
    next: { revalidate: 60 }, // revalidate every 60 seconds
  });

  if (!res.ok) {
    throw new Error("Failed to fetch featured products");
  }

  return res.json();
}

export default async function HomePage() {
  const products = await getFeaturedProducts();

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-12 text-white shadow-lg mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to MiniEcommerce</h1>
        <p className="text-lg">
          Find the best products at amazing prices, right here!
        </p>
        <Link
          href="/products"
          className="inline-block mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
        >
          Shop Now
        </Link>
      </div>

      {/* Featured Products */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
              <p className="text-indigo-600 font-semibold mt-2">₹{product.price}</p>
              <p className="text-yellow-500 text-sm">⭐ {product.rating}</p>

              <Link
                href={`/products/${product.id}`}
                className="inline-block mt-4 w-full text-center bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
