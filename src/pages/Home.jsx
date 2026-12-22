
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>Explore The World With Us</h1>

          <p>
            Discover beautiful destinations and
            make your travel dreams come true.
          </p>

          <Link to="/destinations" className="explore-btn">
            Explore Destinations
          </Link>
        </div>
      </section>

      <section className="popular-section">
        <h2>Popular Destinations</h2>

        <p>
          Discover amazing places and plan your next adventure.
        </p>
      </section>

    </div>
  );
}

export default Home;
