export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} MiniShop. All rights reserved.
        </p>
        <p className="mt-2 text-emerald-400">
          Built with ❤️ using Next.js + Tailwind
        </p>
      </div>
    </footer>
  );
}
