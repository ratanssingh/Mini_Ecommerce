import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{product.name}</h3>
        <p className="text-gray-500 text-sm">{product.category}</p>
        <p className="text-indigo-600 font-bold mt-2">₹{product.price}</p>

        {/* Rating */}
        <p className="text-yellow-500 text-sm mt-1">⭐ {product.rating}</p>

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 text-center bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
          >
            View
          </Link>
          <button
            className="flex-1 bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
