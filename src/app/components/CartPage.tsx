import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../App';

interface CartPageProps {
  cart: CartItem[];
  removeFromCart: (index: number) => void;
}

export function CartPage({ cart, removeFromCart }: CartPageProps) {
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[var(--porcelain)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--charcoal)] text-white p-4">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1>My Cart</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 pb-24">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <ShoppingBag size={64} className="text-gray-300 mb-4" />
            <h2 className="text-gray-500 mb-2">Your cart is empty</h2>
            <p className="text-sm text-gray-400 text-center mb-6">
              Browse movies and add tickets to your cart
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-[var(--teal-dark)] text-white rounded-lg hover:bg-[var(--teal-light)] hover:text-[var(--charcoal)] transition-colors"
            >
              Browse Movies
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-4">
              {cart.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-[var(--charcoal)] mb-1">{item.movieTitle}</h3>
                      <p className="text-sm text-gray-600">Showtime: {item.showtime}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Seats:</span>
                      <span className="text-sm">{item.seats.sort().join(', ')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        {item.seats.length} ticket{item.seats.length > 1 ? 's' : ''}
                      </span>
                      <span className="text-lg">${item.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg p-4 mb-4">
              <h3 className="text-[var(--charcoal)] mb-3">Order Summary</h3>
              <div className="space-y-2 mb-3">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.movieTitle} ({item.seats.length} seat{item.seats.length > 1 ? 's' : ''})
                    </span>
                    <span>${item.price}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                <span>Total</span>
                <span className="text-xl">${total}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="fixed bottom-4 left-4 right-4 max-w-md mx-auto py-4 bg-[var(--teal-dark)] text-white rounded-lg hover:bg-[var(--teal-light)] hover:text-[var(--charcoal)] transition-colors shadow-lg">
              Proceed to Payment - ${total}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
