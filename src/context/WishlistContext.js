import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '../components/Toast/Toast';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const { addToast } = useToast();

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('bookstore_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Error loading wishlist:', error);
      }
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bookstore_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (book) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.find((item) => item.id === book.id);
      if (exists) {
        addToast(`${book.title} is already in wishlist`, 'info');
        return prevWishlist;
      }
      addToast(`${book.title} added to wishlist`, 'success');
      return [...prevWishlist, book];
    });
  };

  const removeFromWishlist = (bookId) => {
    setWishlist((prevWishlist) => {
      const item = prevWishlist.find((item) => item.id === bookId);
      if (item) {
        addToast(`${item.title} removed from wishlist`, 'info');
      }
      return prevWishlist.filter((item) => item.id !== bookId);
    });
  };

  const clearWishlist = () => {
    setWishlist([]);
    addToast('Wishlist cleared', 'info');
  };

  const isInWishlist = (bookId) => {
    return wishlist.some((item) => item.id === bookId);
  };

  const toggleWishlist = (book) => {
    if (isInWishlist(book.id)) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book);
    }
  };

  const value = {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    toggleWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

// Made with Bob
