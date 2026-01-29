import React from 'react';

// Landing Page - Initial homepage with login/signup options
function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center px-4">
      <div className="text-center">
        <img src="/logo.png" alt="Shelf Logo" className="w-24 h-24 mx-auto mb-6" />
        <h1 className="text-6xl font-bold text-white mb-4">Shelf</h1>
        <p className="text-2xl text-indigo-100 mb-8">Your University Textbook Marketplace</p>
        <p className="text-lg text-indigo-50 mb-12 max-w-2xl mx-auto">Buy and sell textbooks with fellow students. Save money, help others, and make your books count.</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => onNavigate('login')} className="px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold text-lg hover:bg-indigo-50 transition">
            Log In
          </button>
          <button onClick={() => onNavigate('signup')} className="px-8 py-4 bg-indigo-700 text-white rounded-lg font-semibold text-lg hover:bg-indigo-800 transition">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
