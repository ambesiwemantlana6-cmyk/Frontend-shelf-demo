import React from 'react';
import { BookOpen, Search } from 'lucide-react';
import BookCard from '../components/BookCard';

// Browse Page - View and search textbook listings
function BrowsePage({ books, onAddToCart, searchQuery, onSearchChange, user }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Browse Textbooks</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title or author..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No textbooks available</h3>
          <p className="text-gray-500">Be the first to list a textbook!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map(book => (
            <BookCard key={book.id} book={book} onAddToCart={onAddToCart} currentUserId={user?.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BrowsePage;
