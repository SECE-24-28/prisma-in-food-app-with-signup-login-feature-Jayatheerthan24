import { getCartItems, removeFromCart } from '@/app/action/cartAction';
import Link from 'next/link';

export default async function CartPage() {
  const items = await getCartItems();
  const total = items.reduce((sum: number, i) => sum + i.item.price * i.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/" className="text-orange-500 hover:text-orange-600 font-medium text-sm flex items-center gap-1">
            ← Back to Menu
          </Link>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xl">🍔</span>
            <span className="font-bold text-gray-800">FoodApp</span>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">🛒 Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-6xl mb-4">🛒</p>
            <p className="text-lg font-medium">Your cart is empty</p>
            <Link href="/" className="mt-4 inline-block text-orange-500 hover:underline text-sm">
              Browse the menu
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((i) => (
              <div key={i.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                <div className="bg-orange-100 rounded-xl h-14 w-14 flex items-center justify-center text-3xl shrink-0">
                  🍴
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{i.item.name}</p>
                  <p className="text-sm text-gray-500">₹{i.item.price} × {i.quantity}</p>
                </div>
                <p className="font-bold text-orange-500 text-lg shrink-0">
                  ₹{(i.item.price * i.quantity).toFixed(2)}
                </p>
                <form action={removeFromCart.bind(null, i.id)}>
                  <button
                    type="submit"
                    className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors text-sm"
                    title="Remove"
                  >
                    ✕
                  </button>
                </form>
              </div>
            ))}

            {/* Total */}
            <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between mt-6 border border-orange-100">
              <span className="text-gray-700 font-medium text-lg">Total</span>
              <span className="text-orange-500 font-bold text-2xl">₹{total.toFixed(2)}</span>
            </div>

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-colors mt-2">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
