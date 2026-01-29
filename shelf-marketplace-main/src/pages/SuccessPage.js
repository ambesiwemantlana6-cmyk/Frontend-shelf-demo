import React from 'react';
import { Check } from 'lucide-react';

// Success Page - Order confirmation
function SuccessPage({ onNavigate }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Successful!</h1>
        <p className="text-xl text-gray-600 mb-8">Your purchase has been completed successfully.</p>
        <p className="text-gray-500 mb-8">You will receive a confirmation email shortly. The seller will contact you to arrange delivery.</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => onNavigate('browse')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => onNavigate('profile')}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            View Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default SuccessPage;
