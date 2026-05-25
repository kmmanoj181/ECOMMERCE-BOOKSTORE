import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '../components/Toast/Toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { addToast } = useToast();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('bookstore_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bookstore_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (book, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === book.id);

      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > book.stock) {
          addToast(`Cannot add more than ${book.stock} items`, 'warning');
          return prevCart;
        }
        addToast(`Updated ${book.title} quantity in cart`, 'success');
        return prevCart.map((item) =>
          item.id === book.id
            ? { ...item, quantity: newQuantity }
            : item
        );
      }

      if (quantity > book.stock) {
        addToast(`Only ${book.stock} items available`, 'warning');
        return prevCart;
      }

      addToast(`${book.title} added to cart`, 'success');
      return [...prevCart, { ...book, quantity }];
    });
  };

  const removeFromCart = (bookId) => {
    setCart((prevCart) => {
      const item = prevCart.find((item) => item.id === bookId);
      if (item) {
        addToast(`${item.title} removed from cart`, 'info');
      }
      return prevCart.filter((item) => item.id !== bookId);
    });
  };

  const updateQuantity = (bookId, quantity) => {
    if (quantity < 1) {
      removeFromCart(bookId);
      return;
    }

    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === bookId) {
          if (quantity > item.stock) {
            addToast(`Only ${item.stock} items available`, 'warning');
            return item;
          }
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
    addToast('Cart cleared', 'info');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const isInCart = (bookId) => {
    return cart.some((item) => item.id === bookId);
  };

  const getCartItem = (bookId) => {
    return cart.find((item) => item.id === bookId);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    isInCart,
    getCartItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Made with Bob
