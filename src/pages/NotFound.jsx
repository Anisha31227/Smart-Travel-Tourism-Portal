
import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-container">

        <div className="not-found-number">404</div>

        <div className="not-found-icon">✈️</div>

        <h1>Oops! Page Not Found</h1>

        <p>
          Looks like you've taken a wrong turn.
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="not-found-buttons">
          <Link to="/" className="not-found-home-btn">
            Back to Home
          </Link>

          <Link to="/destinations" className="not-found-explore-btn">
            Explore Destinations
          </Link>
        </div>

      </div>
    </div>
  );
}

export default NotFound;
