
import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";
import "../styles/DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="details-page">
        <h2>Destination Not Found!</h2>

        <div className="details-actions">
          <Link to="/destinations" className="back-btn">
            Back to Destinations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">

      <img
        src={destination.image}
        alt={destination.name}
        className="details-image"
      />

      <div className="details-info">

        <h1>{destination.name}</h1>

        <h3>{destination.location}</h3>

        <p>{destination.description}</p>

        <h2>Estimated Price: ₹{destination.price}</h2>

        <div className="details-actions">

          <Link
            to={`/booking/${destination.id}`}
            className="back-btn"
          >
            Book Now
          </Link>

          <Link
            to="/destinations"
            className="back-btn"
          >
            Back to Destinations
          </Link>

        </div>

      </div>
    </div>
  );
}

export default DestinationDetails;
