
import { useState, useEffect } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "../components/DestinationCard";
import "../styles/Destination.css";

function Favorites() {

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleFavorite = (id) => {
    setFavorites(
      favorites.filter((favoriteId) => favoriteId !== id)
    );
  };

  const favoriteDestinations = destinations.filter((destination) =>
    favorites.includes(destination.id)
  );

  return (
    <div className="destinations-page">

      <h1>My Favorite Destinations</h1>

      <p className="page-description">
        Your saved favourite travel destinations.
      </p>

      {favoriteDestinations.length > 0 ? (

        <div className="destination-list">

          {favoriteDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              id={destination.id}
              name={destination.name}
              image={destination.image}
              location={destination.location}
              description={destination.description}
              price={destination.price}
              isFavorite={true}
              onFavorite={handleFavorite}
            />
          ))}

        </div>

      ) : (

        <h3>No Favorite Destinations Added Yet!</h3>

      )}

    </div>
  );
}

export default Favorites;
