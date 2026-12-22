
import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";
import "../styles/DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid destination ID
  if (!destination) {
    return (
      <div className="destination-not-found">
        <h1>404</h1>
        <h2>Destination Not Found</h2>
        <p>Sorry, we couldn't find the destination you're looking for.</p>
        <Link to="/destinations" className="primary-btn">
          Explore Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="destination-details-page">

      {/* Hero Section */}
      <section className="destination-hero">
        <img
          src={destination.image}
          alt={destination.name}
          className="destination-hero-image"
        />

        <div className="destination-hero-overlay"></div>

        <div className="destination-hero-content">
          <span className="hero-category">
            {destination.category}
          </span>

          <h1>{destination.name}</h1>

          <p className="hero-location">
            {destination.location}
          </p>

          <p className="hero-description">
            {destination.description}
          </p>

          <Link to={`/booking/${destination.id}`} className="hero-book-btn">
            Book Your Trip
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <div className="destination-content">

        <div className="destination-main">

          {/* About */}
          <section className="destination-card about-card">
            <span className="section-label">DISCOVER</span>
            <h2>About {destination.name}</h2>
            <p>{destination.description}</p>
          </section>

          {/* Attractions */}
          <section className="destination-card">
            <span className="section-label">EXPLORE PLACES</span>
            <h2>Popular Attractions</h2>

            <div className="attractions-grid">
              {destination.attractions?.map((attraction, index) => (
                <div className="attraction-item" key={index}>
                  <span className="attraction-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{attraction}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* Travel Information */}
          <section className="destination-card">
            <span className="section-label">PLAN YOUR JOURNEY</span>
            <h2>Travel Information</h2>
            <p className="travel-information">
              {destination.travelInformation}
            </p>
          </section>

        </div>

        {/* Sidebar */}
        <aside className="destination-sidebar">

          <div className="booking-card">
            <span className="section-label">PLAN YOUR HOLIDAY</span>
            <h2>Your Trip Overview</h2>

            <div className="overview-item">
              <span>Destination</span>
              <strong>{destination.name}</strong>
            </div>

            <div className="overview-item">
              <span>Category</span>
              <strong>{destination.category}</strong>
            </div>

            <div className="overview-item">
              <span>Best Time to Visit</span>
              <strong>{destination.bestTimeToVisit}</strong>
            </div>

            <div className="overview-item">
              <span>Estimated Budget</span>
              <strong>{destination.estimatedBudget}</strong>
            </div>

            <div className="price-box">
              <span>Starting Estimated Price</span>
              <h2>₹{Number(destination.price).toLocaleString("en-IN")}</h2>
              <small>Per person (estimated)</small>
            </div>

            <Link
              to={`/booking/${destination.id}`}
              className="sidebar-book-btn"
            >
              Book This Destination
            </Link>

            <Link to="/destinations" className="sidebar-back-link">
              ← Back to Destinations
            </Link>
          </div>

        </aside>
      </div>

    </div>
  );
}

export default DestinationDetails;
