"use client"; // required for interactivity
import { useState } from "react";

export default function Sidebar({ onSortChange }) {
  const [sortValue, setSortValue] = useState("");

  function handleSortChange(e) {
    const value = e.target.value;
    setSortValue(value);
    onSortChange(value); // notify parent page
  }

  return (
    <aside className="w-64 bg-white shadow-md rounded-xl p-5 h-fit sticky top-20">
      <h2 className="text-lg font-bold text-gray-700 mb-4">Filters</h2>

      {/* Category (UI only for now) */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-600 mb-2">Category</h3>
        <div className="flex flex-col gap-2 text-gray-700">
          <label><input type="checkbox" /> Clothing</label>
          <label><input type="checkbox" /> Footwear</label>
          <label><input type="checkbox" /> Electronics</label>
          <label><input type="checkbox" /> Accessories</label>
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-medium text-gray-600 mb-2">Sort By</h3>
        <select
          value={sortValue}
          onChange={handleSortChange}
          className="w-full border rounded-lg p-2 text-gray-700"
        >
          <option value="">Select</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating: High to Low</option>
        </select>
      </div>
    </aside>
  );
}
