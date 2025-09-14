// components/CartItem.jsx
'use client';
import { useRouter } from 'next/navigation';

export default function CartItem({ item }) {
  const router = useRouter();
  async function handleRemove() {
    await fetch(`http://localhost:3001/cart/${item.id}`, { method: 'DELETE' });
    // Tell Next to refresh server components / cache for path /cart
    router.replace('/cart');     // quick: navigate to same page to force refresh
    router.refresh();            // revalidate caches
  }

  return (
    <div className="flex justify-between items-center border p-3 rounded">
      <div>
        <div className="font-medium">{item.name}</div>
        <div className="text-sm text-gray-500">Qty: {item.quantity || 1}</div>
      </div>
      <div className="flex gap-2 items-center">
        <div>₹{item.price}</div>
        <button onClick={handleRemove} className="px-2 py-1 border rounded">Remove</button>
      </div>
    </div>
  );
}
