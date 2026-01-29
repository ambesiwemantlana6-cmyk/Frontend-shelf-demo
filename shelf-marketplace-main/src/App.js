import React, { useState, useEffect } from 'react';
import { ShoppingCart, BookOpen, User, LogOut, Search, Check, X, Settings, BarChart, Users } from 'lucide-react';

// ============================================================================
// PAGE IMPORTS
// Import all page components from the pages directory
// ============================================================================
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BrowsePage from './pages/BrowsePage';
import SellPage from './pages/SellPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SuccessPage from './pages/SuccessPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

// ============================================================================
// COMPONENT IMPORTS
// Import reusable components from the components directory
// ============================================================================
import Header from './components/Header';

// ============================================================================
// MAIN APP COMPONENT
// Manages state, authentication, book listings, shopping cart, and routing
// ============================================================================
export default function ShelfMarketplace() {
  // =========================================================================
  // STATE MANAGEMENT
  // =========================================================================
  const [currentView, setCurrentView] = useState('landing');
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [allUsers, setAllUsers] = useState([]);

  // =========================================================================
  // DATA PERSISTENCE - Load and save to session storage
  // =========================================================================
  useEffect(() => {
    const loadData = () => {
      const storedUser = sessionStorage.getItem('shelfUser');
      const storedBooks = sessionStorage.getItem('shelfBooks');
      const storedCart = sessionStorage.getItem('shelfCart');
      const storedUsers = sessionStorage.getItem('shelfAllUsers');
      
      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedBooks) setBooks(JSON.parse(storedBooks));
      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedUsers) setAllUsers(JSON.parse(storedUsers));
    };
    loadData();
  }, []);

  useEffect(() => {
    if (user) sessionStorage.setItem('shelfUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    sessionStorage.setItem('shelfBooks', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    sessionStorage.setItem('shelfCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    sessionStorage.setItem('shelfAllUsers', JSON.stringify(allUsers));
  }, [allUsers]);

  // =========================================================================
  // AUTHENTICATION HANDLERS
  // Manage login, signup, and logout operations
  // =========================================================================
  const handleLogin = (email, password, onError) => {
    // Check if user exists in the system
    const existingUser = allUsers.find(u => u.email === email);
    
    if (!existingUser) {
      if (onError) {
        onError('Email not found. Please sign up to create an account.');
      }
      return;
    }
    
    // User found, proceed with login
    setUser(existingUser);
    setCurrentView(existingUser.role === 'admin' ? 'admin' : 'browse');
  };

  const handleSignup = (email, password, name) => {
    const newUser = {
      id: Date.now(),
      email,
      name,
      role: email.includes('admin') ? 'admin' : 'user',
      transactions: [],
      createdAt: new Date().toISOString()
    };
    
    setAllUsers([...allUsers, newUser]);
    setUser(newUser);
    setCurrentView(newUser.role === 'admin' ? 'admin' : 'browse');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    sessionStorage.clear();
    setCurrentView('landing');
  };

  // =========================================================================
  // BOOK MANAGEMENT HANDLERS
  // Handle adding, updating, and deleting book listings
  // =========================================================================
  const addBook = (bookData) => {
    const newBook = {
      ...bookData,
      id: Date.now(),
      sellerId: user.id,
      sellerName: user.name,
      createdAt: new Date().toISOString()
    };
    setBooks([...books, newBook]);
    setCurrentView('browse');
  };

  const deleteBook = (bookId) => {
    setBooks(books.filter(b => b.id !== bookId));
  };

  const updateBook = (bookId, updatedData) => {
    setBooks(books.map(b => b.id === bookId ? {...b, ...updatedData} : b));
  };

  // =========================================================================
  // SHOPPING CART HANDLERS
  // Manage adding and removing items from cart
  // =========================================================================
  const addToCart = (book) => {
    if (!cart.find(item => item.id === book.id)) {
      setCart([...cart, book]);
      alert('Book added to cart!');
    } else {
      alert('This book is already in your cart!');
    }
  };

  const removeFromCart = (bookId) => {
    setCart(cart.filter(item => item.id !== bookId));
  };

  // =========================================================================
  // CHECKOUT AND TRANSACTION HANDLERS
  // Process purchases and track transaction history
  // =========================================================================
  const completeCheckout = (paymentMethod) => {
    const transaction = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + parseFloat(item.price), 0),
      date: new Date().toISOString(),
      paymentMethod,
      status: 'completed',
      userId: user.id
    };
    
    const updatedUser = {
      ...user,
      transactions: [...(user.transactions || []), transaction]
    };
    setUser(updatedUser);
    
    // Update user in all users list
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
    
    // Remove purchased books from listings
    const purchasedIds = cart.map(item => item.id);
    setBooks(books.filter(book => !purchasedIds.includes(book.id)));
    
    setCart([]);
    setCurrentView('success');
  };

  // =========================================================================
  // ADMIN HANDLERS
  // Manage user roles and listings (admin only)
  // =========================================================================
  const updateUserRole = (userId, newRole) => {
    setAllUsers(allUsers.map(u => u.id === userId ? {...u, role: newRole} : u));
  };

  const deleteUser = (userId) => {
    setAllUsers(allUsers.filter(u => u.id !== userId));
    setBooks(books.filter(b => b.sellerId !== userId));
  };

  // =========================================================================
  // SEARCH AND FILTER
  // Filter books based on search query
  // =========================================================================
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // =========================================================================
  // VIEW ROUTING - Render the appropriate page based on currentView
  // =========================================================================
  const renderView = () => {
    switch(currentView) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentView} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={setCurrentView} />;
      case 'signup':
        return <SignupPage onSignup={handleSignup} onNavigate={setCurrentView} />;
      case 'browse':
        return <BrowsePage 
          books={filteredBooks} 
          onAddToCart={addToCart}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          user={user}
        />;
      case 'sell':
        return <SellPage onAddBook={addBook} onNavigate={setCurrentView} />;
      case 'cart':
        return <CartPage 
          cart={cart} 
          onRemove={removeFromCart}
          onCheckout={() => setCurrentView('checkout')}
          onNavigate={setCurrentView}
        />;
      case 'checkout':
        return <CheckoutPage 
          cart={cart}
          onComplete={completeCheckout}
          onNavigate={setCurrentView}
        />;
      case 'success':
        return <SuccessPage onNavigate={setCurrentView} />;
      case 'profile':
        return <ProfilePage user={user} onNavigate={setCurrentView} />;
      case 'admin':
        return <AdminPage 
          user={user}
          allUsers={allUsers}
          books={books}
          onUpdateUserRole={updateUserRole}
          onDeleteUser={deleteUser}
          onDeleteBook={deleteBook}
          onUpdateBook={updateBook}
          onNavigate={setCurrentView}
        />;
      default:
        return <BrowsePage books={filteredBooks} onAddToCart={addToCart} />;
    }
  };

  // =========================================================================
  // MAIN RENDER - Return JSX with Header and View
  // =========================================================================
  return (
    <div className="min-h-screen bg-gray-50">
      {user && currentView !== 'landing' && (
        <Header 
          user={user} 
          cartCount={cart.length}
          onNavigate={setCurrentView}
          onLogout={handleLogout}
        />
      )}
      {renderView()}
    </div>
  );
}
