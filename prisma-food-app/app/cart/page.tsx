import { getCartItems, removeFromCart } from '@/app/action/cartAction';
import { PrismaPg } from '@prisma/adapter-pg';
import Link from 'next/link';
import { Prisma } from '@prisma/client/scripts/default-index.js';

type CartWithItem = Prisma.CartGetPayload<{ include: { item: true } }>;

export default async function CartPage() {
  const items = await getCartItems();
  const total = items.reduce((sum: number, i: CartWithItem) => sum + i.item.price * i.quantity, 0);

  return (
    <>
      <Link href="/">← Back</Link>
      <h2>Your Cart</h2>
      {items.length === 0 ? <p>Cart is empty</p> : (
        <>
          {items.map((i: CartWithItem) => (
            <div key={i.id}>
              <span>{i.item.name}</span> x{i.quantity} — ₹{(i.item.price * i.quantity).toFixed(2)}
              <form action={removeFromCart.bind(null, i.id)}>
                <button type="submit">Remove</button>
              </form>
            </div>
          ))}
          <h3>Total: ₹{total.toFixed(2)}</h3>
        </>
      )}
    </>
  );
}
