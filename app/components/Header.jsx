"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-white font-bold text-2xl tracking-wide">
          Mini<span className="text-emerald-300">Shop</span>
        </Link>

        {/* Links */}
        <div className="flex gap-6 text-white font-medium">
          <Link href="/" className="hover:text-emerald-300 transition">Home</Link>
          <Link href="/products" className="hover:text-emerald-300 transition">Products</Link>
          <Link href="/cart" className="hover:text-emerald-300 transition">Cart</Link>
        </div>
      </nav>
    </header>
  );
}
