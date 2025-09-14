"use client"; // required for sorting and state
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [sortedProducts, setSortedProducts] = useState([]);

  // Fetch products from JSON Server
  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("http://localhost:3001/products");
      const data = await res.json();
      setProducts(data);
      setSortedProducts(data); // default order
    }
    fetchProducts();
  }, []);

  // Handle sorting from Sidebar
  function handleSortChange(value) {
    let sorted = [...products];
    if (value === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (value === "rating-desc") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    setSortedProducts(sorted);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6">
      {/* Sidebar */}
      <Sidebar onSortChange={handleSortChange} />

      {/* Product Grid */}
      <main className="flex-1">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">All Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}
