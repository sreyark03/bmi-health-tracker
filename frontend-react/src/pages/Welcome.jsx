import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/style.css";

const Welcome = () => {
  const navigate = useNavigate();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const motivationalQuotes = [
    {
      text: "Your health is an investment, not an expense.",
      author: "Anonymous"
    },
    {
      text: "Take care of your body. It's the only place you have to live.",
      author: "Jim Rohn"
    },
    {
      text: "The greatest wealth is health.",
      author: "Virgil"
    },
    {
      text: "A healthy outside starts from the inside.",
      author: "Robert Urich"
    },
    {
      text: "Health is not about the weight you lose, but about the life you gain.",
      author: "Dr. Josh Axe"
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Rotate quotes every 5 seconds
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setQuoteIndex((prev) => (prev + 1) % motivationalQuotes.length);
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="welcome-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="url(#gradient1)"/>
            <defs>
              <linearGradient id="gradient1" x1="2" y1="2" x2="22" y2="22">
                <stop offset="0%" stopColor="#667eea"/>
                <stop offset="100%" stopColor="#764ba2"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h1 className="hero-title">BMI Health Calculator</h1>
        <p className="hero-subtitle">
          Track your Body Mass Index and embark on your wellness journey
        </p>
      </div>

      {/* Animated Quote Section */}
      <div className={`quote-section ${isVisible ? 'visible' : ''}`}>
        <div className="quote-icon">"</div>
        <p className="quote-text">{motivationalQuotes[quoteIndex].text}</p>
        <p className="quote-author">— {motivationalQuotes[quoteIndex].author}</p>
      </div>

      {/* Feature Cards */}
      <div className="features-grid">
        <div className="feature-card" style={{ animationDelay: '0.1s' }}>
          <div className="feature-icon">📊</div>
          <h3 className="feature-title">Calculate BMI</h3>
          <p className="feature-description">
            Get instant and accurate Body Mass Index calculations
          </p>
        </div>

        <div className="feature-card" style={{ animationDelay: '0.2s' }}>
          <div className="feature-icon">🍎</div>
          <h3 className="feature-title">Diet Plans</h3>
          <p className="feature-description">
            Receive personalized nutrition recommendations
          </p>
        </div>

        <div className="feature-card" style={{ animationDelay: '0.3s' }}>
          <div className="feature-icon">📈</div>
          <h3 className="feature-title">Track Progress</h3>
          <p className="feature-description">
            Monitor your health journey with detailed history
          </p>
        </div>
      </div>

      {/* CTA Button */}
      <button 
        className="main-btn cta-btn" 
        // Around line 77, change:
onClick={() => navigate("/login")}  // Changed from "/bmi"
      >
        <span>Start Your Health Journey</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-item">
          <div className="stat-number">1M+</div>
          <div className="stat-label">Calculations</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">99%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Available</div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;