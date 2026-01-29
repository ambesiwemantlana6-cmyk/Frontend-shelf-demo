// PROJECT STRUCTURE - SHELF MARKETPLACE
// Professional modular React architecture with clear separation of concerns

// ============================================================================
// ROOT LEVEL
// ============================================================================
// App.js (282 lines) - Main application component
//   └─ Manages state, authentication, routing, and business logic
//   └─ Clean imports from pages and components directories
//   └─ No duplicate component definitions - all extracted to separate files

// ============================================================================
// /src/pages/ DIRECTORY - Full-page Views (10 files)
// One file per page/screen in the application
// ============================================================================
// LandingPage.js - Landing/home page with hero section and auth buttons
// LoginPage.js - User login form with email validation and error handling
// SignupPage.js - User registration with password strength requirements
// BrowsePage.js - Browse and search textbook listings with filtering
// SellPage.js - Form to list textbooks for sale with validations
// CartPage.js - Shopping cart display with item management
// CheckoutPage.js - Payment processing (Card/EFT methods)
// SuccessPage.js - Order confirmation with next action buttons
// ProfilePage.js - User dashboard with account stats and order history
// AdminPage.js - Admin dashboard with 3 tabs (dashboard/users/listings)

// ============================================================================
// /src/components/ DIRECTORY - Reusable Components (2 files)
// Shared components used across multiple pages
// ============================================================================
// Header.js - Navigation bar with cart count, user profile, admin button
// BookCard.js - Reusable card component for displaying individual books

// ============================================================================
// KEY FEATURES - MODULAR ORGANIZATION
// ============================================================================
✓ Reduced main App.js from 1200+ lines to 282 lines
✓ Clear separation between pages and reusable components
✓ Professional comments marking each file's purpose
✓ Organized imports grouped by type (pages, components)
✓ Clean routing logic with switch statement in renderView()
✓ All state management centralized in App.js
✓ No code duplication - each component defined once

// ============================================================================
// AUTHENTICATION & ROUTING
// ============================================================================
// Email-based login with error messages for non-existent accounts
// Admin auto-detection: emails containing "admin" → admin dashboard
// Regular users → browse/sell marketplace
// Session storage persists data across page refreshes

// ============================================================================
// BUSINESS LOGIC - CENTRALIZED IN APP.JS
// ============================================================================
// Authentication: handleLogin, handleSignup, handleLogout
// Book Management: addBook, deleteBook, updateBook
// Shopping Cart: addToCart, removeFromCart, completeCheckout
// Admin Controls: updateUserRole, deleteUser
// Search & Filter: filteredBooks array logic
// View Routing: renderView() switch statement

// ============================================================================
// SCALABILITY & MAINTAINABILITY
// ============================================================================
// ✓ Easy to add new pages - create file in /pages/, import in App.js
// ✓ Easy to add reusable components - create file in /components/
// ✓ Clear file organization makes code discoverable
// ✓ Comments document the purpose of each section
// ✓ Consistent patterns across all pages
// ✓ Props-based data flow from App.js to child components
// ============================================================================
