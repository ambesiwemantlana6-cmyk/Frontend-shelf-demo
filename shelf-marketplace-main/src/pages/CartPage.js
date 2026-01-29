import React from 'react';
import { ShoppingCart, BookOpen, X } from 'lucide-react';

// Cart Page - View and manage shopping cart
function CartPage({ cart, onRemove, onCheckout, onNavigate }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-lg">
          <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Your cart is empty</h3>
          <p className="text-gray-500 mb-6">Add some textbooks to get started</p>
          <button
            onClick={() => onNavigate('browse')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Browse Books
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    {item.author && <p className="text-sm text-gray-600">{item.author}</p>}
                    <p className="text-sm text-gray-500">{item.condition}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xl font-bold text-indigo-600">R{item.price}</span>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition"
                  >
                    <X className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xl font-semibold text-gray-900">Total</span>
              <span className="text-3xl font-bold text-indigo-600">R{total.toFixed(2)}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
