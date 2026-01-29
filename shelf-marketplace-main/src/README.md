# Shelf Marketplace - Source Code Documentation

This document provides an overview of the source code structure and functionality of the Shelf Marketplace React application.

## Overview

Shelf Marketplace is a full-stack web application built with React that allows users to buy and sell books. The application features user authentication, book listings, shopping cart functionality, and administrative controls.

## Folder Structure

```
src/
├── App.css                 # Main application styles
├── App.js                  # Main application component
├── App.test.js             # Unit tests for App component
├── components/             # Reusable UI components
│   ├── BookCard.js         # Component for displaying book information
│   └── Header.js           # Navigation header component
├── index.css               # Global styles and Tailwind CSS imports
├── index.js                # Application entry point
├── logo.svg                # React logo (default)
├── pages/                  # Page components for different views
│   ├── AdminPage.js        # Admin dashboard for managing users and listings
│   ├── BrowsePage.js       # Main browsing page for book listings
│   ├── CartPage.js         # Shopping cart page
│   ├── CheckoutPage.js     # Checkout and payment page
│   ├── LandingPage.js      # Welcome/landing page
│   ├── LoginPage.js        # User login page
│   ├── ProfilePage.js      # User profile and transaction history
│   ├── SellPage.js         # Page for adding new book listings
│   ├── SignupPage.js       # User registration page
│   └── SuccessPage.js      # Order confirmation page
├── reportWebVitals.js      # Web vitals reporting utility
└── setupTests.js           # Jest testing configuration
```

## Main Files

### App.js
The main application component that manages global state and routing. Key features:
- State management for users, books, cart, and authentication
- Data persistence using sessionStorage
- Authentication handlers (login, signup, logout)
- Book management (add, delete, update)
- Shopping cart operations
- Checkout and transaction processing
- Admin functionality for user and listing management
- View routing based on current application state

### index.js
The entry point for the React application. Renders the main App component into the DOM and includes web vitals reporting.

### App.css
Contains custom CSS styles for the application, including:
- App logo animation
- Header styling
- Color scheme and layout

### index.css
Global styles including:
- Tailwind CSS framework imports
- Font family definitions
- Base styles for body and code elements

## Components

### Header.js
Navigation component displayed for authenticated users. Features:
- User information display
- Cart item count
- Navigation links (Browse, Sell, Profile, Admin)
- Logout functionality

### BookCard.js
Reusable component for displaying individual book listings. Shows:
- Book title, author, price
- Seller information
- Add to cart functionality

## Pages

### LandingPage.js
Welcome page for unauthenticated users with navigation to login/signup.

### LoginPage.js
User authentication page with email/password login.

### SignupPage.js
User registration page for creating new accounts.

### BrowsePage.js
Main marketplace page displaying available book listings with search functionality.

### SellPage.js
Form for authenticated users to add new book listings.

### CartPage.js
Shopping cart view showing selected items with remove and checkout options.

### CheckoutPage.js
Payment processing page for completing purchases.

### SuccessPage.js
Order confirmation page displayed after successful checkout.

### ProfilePage.js
User profile page showing account information and transaction history.

### AdminPage.js
Administrative dashboard for managing users and book listings (admin users only).

## Testing

### App.test.js
Basic unit test for the App component using React Testing Library.

### setupTests.js
Jest configuration for running tests with additional matchers from @testing-library/jest-dom.

## Utilities

### reportWebVitals.js
Utility for measuring and reporting web performance metrics using the web-vitals library.

## Architecture Notes

- **State Management**: Uses React hooks (useState, useEffect) for local state management
- **Data Persistence**: Session storage for maintaining state across page refreshes
- **Routing**: View-based routing implemented within App.js using conditional rendering
- **Styling**: Tailwind CSS for utility-first styling with custom CSS for specific components
- **Icons**: Lucide React icons for UI elements
- **Testing**: Jest and React Testing Library for unit testing

## Data Flow

1. User data, book listings, and cart state are stored in sessionStorage
2. App.js loads persisted data on mount and saves changes automatically
3. Authentication state determines available views and functionality
4. Book listings are filtered and displayed based on search queries
5. Transactions update user history and remove purchased items from listings

This documentation provides a high-level overview. For detailed implementation specifics, refer to the individual component files and their inline comments.
