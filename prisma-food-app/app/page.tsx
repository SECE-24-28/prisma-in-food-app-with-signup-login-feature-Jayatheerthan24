import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { addToCart } from '@/app/action/cartAction';
import Link from 'next/link';

const categoryEmoji: Record<string, string> = {
  'Main Course': '🍽️',
  'Breakfast': '🍳',
  'Dessert': '🍰',
  'Drinks': '🥤',
};

export default async function Home() {
  const cookieStore = await cookies();
  const userEmail = cookieStore.get('userEmail')?.value;
  if (!userEmail) redirect('/login');

  const items = await prisma.menuItem.findMany();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍽️</span>
            <span className="text-xl font-bold text-gray-800">Foodie's App</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 hidden sm:block">{userEmail}</span>
            <Link
              href="/cart"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1"
            >
              🛒 Cart
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-400 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold">What would you like to eat?</h1>
          <p className="mt-2 text-orange-100">Fresh, delicious meals delivered to you</p>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="text-lg">No menu items yet. Run the seed script!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                <div className="bg-gradient-to-br from-orange-100 to-amber-50 h-36 flex items-center justify-center text-6xl">
                  {categoryEmoji[item.category] ?? '🍴'}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-800 text-lg leading-tight">{item.name}</h3>
                    <span className="text-orange-500 font-bold text-lg whitespace-nowrap">₹{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-1 flex-1">{item.description}</p>
                  <span className="inline-block mt-2 text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full w-fit">
                    {item.category}
                  </span>
                  <form action={addToCart.bind(null, item.id)} className="mt-3">
                    <button
                      type="submit"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium py-2 rounded-lg transition-colors"
                    >
                      Add to Cart
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
