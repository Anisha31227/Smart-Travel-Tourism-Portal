
import { useState, useEffect } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "./DestinationCard";

function DestinationList() {
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [budget, setBudget] = useState("All");
  const [sortPrice, setSortPrice] = useState("default");

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favoriteId) => favoriteId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Get unique locations
  const locations = [
    "All",
    ...new Set(destinations.map((destination) => destination.location))
  ];

  // Get unique categories
  const categories = [
    "All",
    ...new Set(destinations.map((destination) => destination.category))
  ];

  // Search and filter destinations
  const filteredDestinations = destinations
    .filter((destination) => {
      const matchesSearch =
        destination.name.toLowerCase().includes(search.toLowerCase()) ||
        destination.location.toLowerCase().includes(search.toLowerCase());

      const matchesLocation =
        selectedLocation === "All" ||
        destination.location === selectedLocation;

      const matchesCategory =
        selectedCategory === "All" ||
        destination.category === selectedCategory;

      const matchesBudget =
        budget === "All" || destination.price <= Number(budget);

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesBudget
      );
    })
    .sort((a, b) => {
      if (sortPrice === "low-high") return a.price - b.price;
      if (sortPrice === "high-low") return b.price - a.price;
      return 0;
    });

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setSelectedLocation("All");
    setSelectedCategory("All");
    setBudget("All");
    setSortPrice("default");
  };

  return (
    <div>
      <div className="filter-container">

        {/* Search by Name or Location */}
        <input
          type="text"
          placeholder="Search by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {/* Location Filter */}
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="location-filter"
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location === "All" ? "All Locations" : location}
            </option>
          ))}
        </select>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="location-filter"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>

        {/* Budget Filter */}
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="location-filter"
        >
          <option value="All">All Budgets</option>
          <option value="5000">Under ₹5,000</option>
          <option value="10000">Under ₹10,000</option>
          <option value="15000">Under ₹15,000</option>
          <option value="20000">Under ₹20,000</option>
          <option value="25000">Under ₹25,000</option>
        </select>

        {/* Price Sorting */}
        <select
          value={sortPrice}
          onChange={(e) => setSortPrice(e.target.value)}
          className="location-filter"
        >
          <option value="default">Sort by Price</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>

        <button onClick={resetFilters} className="reset-btn">
          Reset Filters
        </button>
      </div>

      {/* Result Count */}
      <p className="result-count">
        Showing {filteredDestinations.length} destinations
      </p>

{/* Destination Cards */}
<div className="destination-list">
  {destinations.length === 0 ? (
    <div className="no-results">
      <h2>No Destinations Available!</h2>
      <p>New travel destinations will be added soon.</p>
    </div>
  ) : filteredDestinations.length > 0 ? (
    filteredDestinations.map((destination) => (
      <DestinationCard
        key={destination.id}
        id={destination.id}
        name={destination.name}
        image={destination.image}
        location={destination.location}
        description={destination.description}
        price={destination.price}
        isFavorite={favorites.includes(destination.id)}
        onFavorite={handleFavorite}
      />
    ))
  ) : (
    <div className="no-results">
      <h2>No Destinations Found!</h2>
      <p>Try another search or change your filters.</p>
    </div>
  )}
</div>
</div>
);
}

export default DestinationList;
