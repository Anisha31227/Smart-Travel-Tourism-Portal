
import { useState } from "react";
import packages from "../data/packages.json";
import PackageList from "../components/PackageList";
import "../styles/Package.css";

function Packages() {

  const [priceFilter, setPriceFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  const filteredPackages = packages.filter((tourPackage) => {

    const priceMatch =
      priceFilter === "all" ||
      (priceFilter === "under8000" && tourPackage.price < 8000) ||
      (priceFilter === "8000to12000" &&
        tourPackage.price >= 8000 &&
        tourPackage.price <= 12000) ||
      (priceFilter === "above12000" && tourPackage.price > 12000);

    const days = Number(tourPackage.duration.split(" ")[0]);

    const durationMatch =
      durationFilter === "all" ||
      days === Number(durationFilter);

    return priceMatch && durationMatch;
  });

  const sortedPackages = [...filteredPackages].sort((a, b) => {

    if (sortOrder === "lowToHigh") {
      return a.price - b.price;
    }

    if (sortOrder === "highToLow") {
      return b.price - a.price;
    }

    return 0;
  });

  return (
    <div className="packages-page">

      <h1>Explore Our Tour Packages</h1>

      <p className="package-description">
        Choose your favourite tour package and enjoy your journey.
      </p>

      <div className="package-filters">

        <div>
          <label>Filter by Price</label>

          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="under8000">Below ₹8,000</option>
            <option value="8000to12000">₹8,000 - ₹12,000</option>
            <option value="above12000">Above ₹12,000</option>
          </select>
        </div>

        <div>
          <label>Filter by Duration</label>

          <select
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
          >
            <option value="all">All Durations</option>
            <option value="2">2 Days</option>
            <option value="3">3 Days</option>
            <option value="4">4 Days</option>
            <option value="5">5 Days</option>
          </select>
        </div>

        <div>
          <label>Sort by Price</label>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="lowToHigh">Low to High</option>
            <option value="highToLow">High to Low</option>
          </select>
        </div>

      </div>

      <PackageList packages={sortedPackages} />

    </div>
  );
}

export default Packages;
