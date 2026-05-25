import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import Loading from '../../components/Loading/Loading';
import booksData from '../../data/books.json';
import './Books.css';

const Books = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  const categories = ['All', 'Fiction', 'Technology', 'Science', 'Self-help', 'Business', 'History', 'Biography'];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setBooks(booksData);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    let result = [...books];

    // Apply category filter
    if (selectedCategory !== 'All') {
      result = result.filter(book => book.category === selectedCategory);
    }

    // Apply price range filter
    result = result.filter(book => book.price >= priceRange[0] && book.price <= priceRange[1]);

    // Apply rating filter
    if (minRating > 0) {
      result = result.filter(book => book.rating >= minRating);
    }

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.publishedYear - a.publishedYear);
        break;
      default:
        break;
    }

    setFilteredBooks(result);
  }, [books, selectedCategory, priceRange, minRating, sortBy, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category !== 'All') {
      searchParams.set('category', category);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
    if (value !== 'default') {
      searchParams.set('sort', value);
    } else {
      searchParams.delete('sort');
    }
    setSearchParams(searchParams);
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);
  };

  const handleRatingChange = (rating) => {
    setMinRating(rating === minRating ? 0 : rating);
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setPriceRange([0, 100]);
    setMinRating(0);
    setSortBy('default');
    setSearchQuery('');
    setSearchParams({});
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="books-page">
      <div className="books-container container">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h2>Filters</h2>
            <button onClick={clearFilters} className="clear-filters">
              Clear All
            </button>
          </div>

          {/* Category Filter */}
          <div className="filter-section">
            <h3 className="filter-title">Category</h3>
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="filter-section">
            <h3 className="filter-title">Price Range</h3>
            <div className="price-filter">
              <input
                type="range"
                min="0"
                max="100"
                value={priceRange[1]}
                onChange={handlePriceChange}
                className="price-slider"
              />
              <div className="price-labels">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="filter-section">
            <h3 className="filter-title">Minimum Rating</h3>
            <div className="rating-filters">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  className={`rating-filter-btn ${minRating === rating ? 'active' : ''}`}
                  onClick={() => handleRatingChange(rating)}
                >
                  <span className="stars">
                    {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                  </span>
                  <span className="rating-text">& Up</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Books Grid */}
        <div className="books-content">
          <div className="books-header">
            <div className="books-info">
              <h1 className="books-title">
                {searchQuery ? `Search results for "${searchQuery}"` : 'All Books'}
              </h1>
              <p className="books-count">
                {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found
              </p>
            </div>
            <div className="sort-section">
              <label htmlFor="sort">Sort by:</label>
              <select
                id="sort"
                value={sortBy}
                onChange={handleSortChange}
                className="sort-select"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">📚</div>
              <h2>No books found</h2>
              <p>Try adjusting your filters or search query</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="books-grid">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Books;

// Made with Bob
