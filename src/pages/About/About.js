import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1>About BookHaven</h1>
          <p className="about-subtitle">Your trusted online destination for discovering great books</p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2024, BookHaven was born from a simple passion: connecting readers with the books they love. 
              We believe that every book has the power to inspire, educate, and transform lives. Our mission is to make 
              quality literature accessible to everyone, everywhere.
            </p>
            <p>
              What started as a small online bookstore has grown into a thriving community of book lovers. We carefully 
              curate our collection to include bestsellers, hidden gems, and everything in between across all genres.
            </p>
          </section>

          <section className="about-section">
            <h2>Why Choose Us</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📚</div>
                <h3>Vast Selection</h3>
                <p>Thousands of books across all genres, from classics to contemporary bestsellers.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>Best Prices</h3>
                <p>Competitive pricing and regular discounts to make reading affordable for everyone.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🚚</div>
                <h3>Fast Delivery</h3>
                <p>Quick and reliable shipping to get your books to you as soon as possible.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⭐</div>
                <h3>Quality Service</h3>
                <p>Dedicated customer support team ready to help with any questions or concerns.</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Our Values</h2>
            <div className="values-list">
              <div className="value-item">
                <h3>📖 Passion for Reading</h3>
                <p>We're readers first, and we love sharing our passion with our community.</p>
              </div>
              <div className="value-item">
                <h3>🤝 Customer First</h3>
                <p>Your satisfaction is our priority. We go above and beyond to ensure a great experience.</p>
              </div>
              <div className="value-item">
                <h3>🌍 Accessibility</h3>
                <p>Making quality literature accessible to readers everywhere, regardless of location or budget.</p>
              </div>
              <div className="value-item">
                <h3>💡 Innovation</h3>
                <p>Continuously improving our platform to provide the best online book shopping experience.</p>
              </div>
            </div>
          </section>

          <section className="about-section stats-section">
            <h2>BookHaven by Numbers</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Books Available</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50,000+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100+</div>
                <div className="stat-label">Publishers</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">4.8★</div>
                <div className="stat-label">Average Rating</div>
              </div>
            </div>
          </section>

          <section className="about-section cta-section">
            <h2>Join Our Community</h2>
            <p>
              Become part of the BookHaven family and discover your next favorite book today. 
              Whether you're a casual reader or a book enthusiast, we have something for everyone.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

// Made with Bob
