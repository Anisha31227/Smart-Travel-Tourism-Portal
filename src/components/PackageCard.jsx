
import { useState } from "react";

function PackageCard(props) {

  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="package-card">

      <img
        src={props.image}
        alt={props.name}
        className="package-image"
      />

      <div className="package-info">

        <h2>{props.name}</h2>

        <p>
          <strong>Destination:</strong> {props.destination}
        </p>

        <p>
          <strong>Duration:</strong> {props.duration}
        </p>

        <p>{props.description}</p>

        <div className="package-highlights">
          <h3>Tour Highlights</h3>

          <ul>
            {props.highlights?.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </div>

        <h3>
          Price: ₹{Number(props.price).toLocaleString("en-IN")}
        </h3>

        {/* View Details Button */}
        <button
          className="package-details-btn"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Hide Details" : "View Details"}
        </button>

        {/* Package Details */}
        {showDetails && (
          <div className="package-extra-details">

            <h3>Package Information</h3>

            <p>
              <strong>Package Name:</strong> {props.name}
            </p>

            <p>
              <strong>Destination:</strong> {props.destination}
            </p>

            <p>
              <strong>Trip Duration:</strong> {props.duration}
            </p>

            <p>
              <strong>Total Price:</strong> ₹
              {Number(props.price).toLocaleString("en-IN")}
            </p>

            <p>
              This package includes sightseeing and memorable
              travel experiences.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default PackageCard;
