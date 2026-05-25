import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Button from '../Button/Button';
import Card from '../Card/Card';
import './BookCard.css';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const inWishlist = isInWishlist(book.id);

  const handleCardClick = () => {
    navigate(`/books/${book.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(book);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star star-full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star star-half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star star-empty">★</span>);
    }

    return stars;
  };

  return (
    <Card hover className="book-card" onClick={handleCardClick}>
      <div className="book-card-image-wrapper">
        <img src={book.image} alt={book.title} className="book-card-image" />
        <button
          className={`wishlist-btn ${inWishlist ? 'wishlist-active' : ''}`}
          onClick={handleWishlistToggle}
          aria-label="Add to wishlist"
        >
          <span className="heart-icon">{inWishlist ? '❤️' : '🤍'}</span>
        </button>
        {book.stock < 10 && book.stock > 0 && (
          <span className="stock-badge low-stock">Only {book.stock} left</span>
        )}
        {book.stock === 0 && (
          <span className="stock-badge out-of-stock">Out of Stock</span>
        )}
      </div>
      <div className="book-card-content">
        <div className="book-card-category">{book.category}</div>
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>
        <div className="book-card-rating">
          <div className="stars">{renderStars(book.rating)}</div>
          <span className="rating-value">{book.rating}</span>
        </div>
        <p className="book-card-description">
          {book.description.substring(0, 100)}...
        </p>
        <div className="book-card-footer">
          <div className="book-card-price">${book.price.toFixed(2)}</div>
          <Button
            size="small"
            onClick={handleAddToCart}
            disabled={book.stock === 0}
          >
            {book.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default BookCard;

// Made with Bob
