
import DestinationList from "../components/DestinationList";
import "../styles/Destination.css";

function Destinations() {
  return (
    <div className="destinations-page">

      <h1>Explore Destinations</h1>

      <p className="page-description">
        Discover beautiful places and plan your next adventure.
      </p>

      <DestinationList />

    </div>
  );
}

export default Destinations;
