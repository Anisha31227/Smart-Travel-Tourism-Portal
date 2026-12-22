
import { Link } from "react-router-dom";

function DestinationCard(props) {
  return (
    <div className="destination-card">

      <img
        src={props.image}
        alt={props.name}
        className="destination-image"
      />

      <div className="destination-info">

        <h2>{props.name}</h2>

        <p className="location">{props.location}</p>

        <p className="destination-description">
          {props.description}
        </p>

        <h3>
          Estimated Price: ₹{Number(props.price).toLocaleString("en-IN")}
        </h3>

        <div className="destination-actions">

          <button
            className="favorite-btn"
            onClick={() => props.onFavorite(props.id)}
          >
            {props.isFavorite ? "Remove Favorite" : "Add to Favorites"}
          </button>

          <Link
            to={`/destination/${props.id}`}
            className="details-btn"
          >
            View Details
          </Link>

        </div>

      </div>
    </div>
  );
}

export default DestinationCard;
