import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import Button from '../../components/Button/Button';
import Loading from '../../components/Loading/Loading';
import booksData from '../../data/books.json';
import './Home.css';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      // Get featured books (highest rated)
      const featured = [...booksData]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);
      setFeaturedBooks(featured);

      // Get best sellers (random selection for demo)
      const sellers = [...booksData]
        .sort(() => Math.random() - 0.5)
        .slice(0, 8);
      setBestSellers(sellers);

      setLoading(false);
    }, 500);
  }, []);

  const categories = [
    { name: 'Fiction', icon: '📖', color: '#2563EB' },
    { name: 'Technology', icon: '💻', color: '#10B981' },
    { name: 'Science', icon: '🔬', color: '#8B5CF6' },
    { name: 'Self-help', icon: '🌟', color: '#F59E0B' },
    { name: 'Business', icon: '💼', color: '#EF4444' },
    { name: 'History', icon: '🏛️', color: '#6366F1' },
    { name: 'Biography', icon: '👤', color: '#EC4899' },
  ];

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <div className="hero-text">
            <h1 className="hero-title">
              Discover Your Next
              <span className="hero-highlight"> Great Read</span>
            </h1>
            <p className="hero-description">
              Explore thousands of books across all genres. From bestsellers to hidden gems,
              find your perfect book at BookHaven.
            </p>
            <div className="hero-actions">
              <Link to="/books">
                <Button size="large">Browse Books</Button>
              </Link>
              <Link to="/books?sort=rating">
                <Button size="large" variant="outline">Top Rated</Button>
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">1000+</div>
                <div className="stat-label">Books</div>
              </div>
              <div className="stat">
                <div className="stat-value">50+</div>
                <div className="stat-label">Authors</div>
              </div>
              <div className="stat">
                <div className="stat-value">4.8★</div>
                <div className="stat-label">Rating</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=800&fit=crop"
                alt="Books"
                className="hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/books?category=${category.name}`}
                className="category-card"
                style={{ '--category-color': category.color }}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Books</h2>
            <Link to="/books">
              <Button variant="ghost">View All →</Button>
            </Link>
          </div>
          <div className="books-grid">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="bestsellers-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Best Sellers</h2>
            <Link to="/books?sort=popular">
              <Button variant="ghost">View All →</Button>
            </Link>
          </div>
          <div className="books-grid">
            {bestSellers.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2 className="newsletter-title">Stay Updated</h2>
              <p className="newsletter-description">
                Subscribe to our newsletter and get the latest book recommendations,
                exclusive offers, and updates delivered to your inbox.
              </p>
            </div>
            <form className="newsletter-form-home">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input-home"
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

// Made with Bob
