import React from 'react';
import { BookOpen } from 'lucide-react';

// Book Card Component - Displays individual book listings
function BookCard({ book, onAddToCart, currentUserId }) {
  const isOwnBook = book.sellerId === currentUserId;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="h-48 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
        {book.image ? (
          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
        ) : (
          <BookOpen className="w-16 h-16 text-indigo-400" />
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{book.title}</h3>
        {book.author && <p className="text-gray-600 mb-2">by {book.author}</p>}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-indigo-600">R{book.price}</span>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            {book.condition}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-4">Sold by {book.sellerName}</p>
        {!isOwnBook ? (
          <button
            onClick={() => onAddToCart(book)}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Add to Cart
          </button>
        ) : (
          <button
            disabled
            className="w-full bg-gray-300 text-gray-500 py-2 rounded-lg font-semibold cursor-not-allowed"
          >
            Your Listing
          </button>
        )}
      </div>
    </div>
  );
}

export default BookCard;
