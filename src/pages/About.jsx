
import { Link } from "react-router-dom";
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span>DISCOVER THE WORLD</span>
          <h1>Your Journey Begins With TravelWorld</h1>
          <p>
            Discover amazing destinations, create unforgettable memories
            and experience the beauty of travelling with us.
          </p>
          <Link to="/destinations" className="about-hero-btn">
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
            alt="Beautiful mountain destination"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-tag">ABOUT TRAVELWORLD</span>
          <h2>Making Every Journey Special</h2>
          <p>
            TravelWorld is a travel and tourism portal designed to make
            travel planning simple, convenient and enjoyable.
          </p>
          <p>
            Our platform helps users discover beautiful destinations,
            explore exciting packages, save their favourite places and
            book memorable trips.
          </p>
          <Link to="/destinations" className="about-text-link">
            Discover More →
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="about-features">
        <div className="about-section-heading">
          <span>WHY TRAVELWORLD</span>
          <h2>Travel Made Simple For You</h2>
          <p>Everything you need to plan your next adventure.</p>
        </div>

        <div className="about-feature-grid">
          <div className="about-feature-card">
            <div className="about-feature-icon">🌍</div>
            <h3>Explore Destinations</h3>
            <p>
              Discover beautiful places and find your next favourite
              travel destination.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">🧳</div>
            <h3>Travel Packages</h3>
            <p>
              Explore exciting travel packages and choose trips that
              match your budget.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">❤️</div>
            <h3>Save Your Favorites</h3>
            <p>
              Save the destinations you love and easily find them
              whenever you need.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="about-mission-content">
          <span>OUR PURPOSE</span>
          <h2>Our Mission</h2>
          <p>
            Our mission is to make travel planning easier for everyone
            by providing useful destination information, exciting travel
            options and a user-friendly booking experience.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready For Your Next Adventure?</h2>
        <p>Explore new places and make memories that last forever.</p>
        <Link to="/destinations" className="about-cta-btn">
          Start Exploring
        </Link>
      </section>

    </div>
  );
}

export default About;
