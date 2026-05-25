import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Button from '../../components/Button/Button';
import BookCard from '../../components/BookCard/BookCard';
import Loading from '../../components/Loading/Loading';
import booksData from '../../data/books.json';
import './BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, getCartItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [relatedBooks, setRelatedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const foundBook = booksData.find(b => b.id === parseInt(id));
      if (foundBook) {
        setBook(foundBook);
        
        // Get related books from same category
        const related = booksData
          .filter(b => b.category === foundBook.category && b.id !== foundBook.id)
          .slice(0, 4);
        setRelatedBooks(related);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= book.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    addToCart(book, quantity);
  };

  const handleBuyNow = () => {
    addToCart(book, quantity);
    navigate('/cart');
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

  if (loading) {
    return <Loading fullScreen />;
  }

  if (!book) {
    return (
      <div className="not-found">
        <div className="container">
          <h1>Book Not Found</h1>
          <p>The book you're looking for doesn't exist.</p>
          <Link to="/books">
            <Button>Browse Books</Button>
          </Link>
        </div>
      </div>
    );
  }

  const inCart = isInCart(book.id);
  const cartItem = getCartItem(book.id);
  const inWishlist = isInWishlist(book.id);

  return (
    <div className="book-details-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="separator">/</span>
          <Link to="/books">Books</Link>
          <span className="separator">/</span>
          <Link to={`/books?category=${book.category}`}>{book.category}</Link>
          <span className="separator">/</span>
          <span className="current">{book.title}</span>
        </nav>

        {/* Book Details */}
        <div className="book-details-content">
          <div className="book-image-section">
            <img src={book.image} alt={book.title} className="book-detail-image" />
            <button
              className={`wishlist-btn-detail ${inWishlist ? 'active' : ''}`}
              onClick={() => toggleWishlist(book)}
            >
              <span className="heart-icon">{inWishlist ? '❤️' : '🤍'}</span>
              <span>{inWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
            </button>
          </div>

          <div className="book-info-section">
            <div className="book-category-badge">{book.category}</div>
            <h1 className="book-detail-title">{book.title}</h1>
            <p className="book-detail-author">by {book.author}</p>

            <div className="book-rating-section">
              <div className="stars-large">{renderStars(book.rating)}</div>
              <span className="rating-value-large">{book.rating}</span>
              <span className="rating-count">(250 reviews)</span>
            </div>

            <div className="book-price-section">
              <div className="book-detail-price">${book.price.toFixed(2)}</div>
              {book.stock < 10 && book.stock > 0 && (
                <span className="stock-warning">Only {book.stock} left in stock!</span>
              )}
              {book.stock === 0 && (
                <span className="out-of-stock-badge">Out of Stock</span>
              )}
            </div>

            <div className="book-description-section">
              <h2>Description</h2>
              <p className="book-full-description">{book.description}</p>
            </div>

            <div className="book-meta">
              <div className="meta-item">
                <span className="meta-label">Published:</span>
                <span className="meta-value">{book.publishedYear}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{book.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Stock:</span>
                <span className="meta-value">{book.stock} available</span>
              </div>
            </div>

            {book.stock > 0 && (
              <div className="quantity-section">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= book.stock}
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div className="action-buttons">
              <Button
                size="large"
                fullWidth
                onClick={handleAddToCart}
                disabled={book.stock === 0}
              >
                {inCart ? `Update Cart (${cartItem?.quantity})` : 'Add to Cart'}
              </Button>
              <Button
                size="large"
                fullWidth
                variant="accent"
                onClick={handleBuyNow}
                disabled={book.stock === 0}
              >
                Buy Now
              </Button>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <section className="related-books-section">
            <h2 className="section-title">Related Books</h2>
            <div className="related-books-grid">
              {relatedBooks.map((relatedBook) => (
                <BookCard key={relatedBook.id} book={relatedBook} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default BookDetails;

// Made with Bob
