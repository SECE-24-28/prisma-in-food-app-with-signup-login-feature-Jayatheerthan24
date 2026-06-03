import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import Link from 'next/link';

export default async function Home() {
  const cookieStore = await cookies();
  const userEmail = cookieStore.get('userEmail')?.value;
  if (!userEmail) redirect('/login');

  const items = await prisma.menuItem.findMany();

  return (
    <>
      <nav style={{ display: 'flex', gap: '20px', padding: '10px' }}>
        <Link href="/cart">Cart</Link>
        <span>{userEmail}</span>
      </nav>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', padding: '20px' }}>
        {items.map((item) => (
          <div key={item.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>₹{item.price}</p>
            <span>{item.category}</span>
            <form action={async () => { 'use server'; const { addToCart } = await import('@/app/action/cartAction'); await addToCart(item.id); }}>
              <button type="submit">Add to Cart</button>
            </form>
          </div>
        ))}
      </div>
    </>
  );
}
