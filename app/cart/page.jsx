// app/cart/page.jsx (server component)
import { fetchCart } from '../../lib/api';
import CartItem from '../components/CartItem';

export default async function CartPage() {
  const items = await fetchCart({ noStore: true });

  const total = items.reduce((s, it) => s + (it.price * (it.quantity || 1)), 0);

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? <p>Cart is empty</p> :
        <div className="space-y-4">
          {items.map(item => <CartItem key={item.id} item={item} />)}
          <div className="mt-4 font-semibold">Total: ₹{total}</div>
        </div>}
    </section>
  );
}
