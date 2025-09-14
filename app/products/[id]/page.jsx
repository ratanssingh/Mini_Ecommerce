import { JSON_SERVER } from "../../../lib/api";

// Fetch a single product
async function getProduct(id) {
  const res = await fetch(`${JSON_SERVER}/products/${id}`, { cache: "no-store" });
  return res.json();
}

export default async function ProductDetail({ params }) {
  const product = await getProduct(params.id);

  if (!product) {
    return <div className="p-6 text-red-500">Product not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-gray-500 mt-2">{product.category}</p>
          <p className="text-indigo-600 font-bold text-xl mt-4">₹{product.price}</p>
          <p className="text-yellow-500 mt-2">⭐ {product.rating}</p>
          <p className="mt-4 text-gray-700">
            This is a great {product.category.toLowerCase()} item you can buy now!
          </p>

          <button className="mt-6 w-full bg-emerald-500 text-white py-3 rounded-lg hover:bg-emerald-600 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
