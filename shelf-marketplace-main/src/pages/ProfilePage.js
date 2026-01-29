import React from 'react';
import { ShoppingCart } from 'lucide-react';

// Profile Page - User account and order history
function ProfilePage({ user, onNavigate }) {
  const transactions = user?.transactions || [];
  const totalSpent = transactions.reduce((sum, t) => sum + t.total, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl font-bold text-indigo-600 mb-2">{transactions.length}</div>
          <div className="text-gray-600">Total Orders</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl font-bold text-green-600 mb-2">R{totalSpent.toFixed(2)}</div>
          <div className="text-gray-600">Total Spent</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl font-bold text-purple-600 mb-2">{user?.name}</div>
          <div className="text-gray-600">Account Name</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Order History</h2>
        
        {transactions.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map(transaction => (
              <div key={transaction.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="font-semibold text-gray-900">Order #{transaction.id}</div>
                    <div className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-indigo-600">R{transaction.total.toFixed(2)}</div>
                    <div className="text-sm text-green-600">{transaction.status}</div>
                  </div>
                </div>
                <div className="space-y-1">
                  {transaction.items.map(item => (
                    <div key={item.id} className="text-sm text-gray-700">• {item.title}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
