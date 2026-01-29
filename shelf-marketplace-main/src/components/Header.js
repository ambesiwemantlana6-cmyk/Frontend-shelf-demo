import React from 'react';
import { ShoppingCart, User, LogOut } from 'lucide-react';

// Header Component - Navigation bar shown to logged-in users
function Header({ user, cartCount, onNavigate, onLogout }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => onNavigate('browse')} className="flex items-center gap-2">
            <img src="/logo.png" alt="Shelf Logo" className="w-8 h-8" />
            <span className="text-2xl font-bold text-gray-900">Shelf</span>
          </button>
          <nav className="flex gap-6">
            <button onClick={() => onNavigate('browse')} className="text-gray-700 hover:text-indigo-600">Browse</button>
            <button onClick={() => onNavigate('sell')} className="text-gray-700 hover:text-indigo-600">Sell</button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('cart')} className="relative p-2 hover:bg-gray-100 rounded-lg">
            <ShoppingCart className="w-6 h-6 text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => onNavigate('profile')} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg">
            <User className="w-6 h-6 text-gray-700" />
            <span className="text-sm font-medium text-gray-700">{user.name}</span>
          </button>
          {user.role === 'admin' && (
            <button onClick={() => onNavigate('admin')} className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition text-sm">
              ⚙️ Admin
            </button>
          )}
          <button onClick={onLogout} className="p-2 hover:bg-gray-100 rounded-lg">
            <LogOut className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
