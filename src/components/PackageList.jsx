
import packages from "../data/packages.json";
import PackageCard from "./PackageCard";

function PackageList() {
  return (
    <div className="package-list">
      {packages.length > 0 ? (
        packages.map((tourPackage) => (
          <PackageCard
            key={tourPackage.id}
            name={tourPackage.name}
            image={tourPackage.image}
            duration={tourPackage.duration}
            description={tourPackage.description}
            price={tourPackage.price}
          />
        ))
      ) : (
        <div className="no-results">
          <h2>No Tour Packages Available!</h2>
          <p>Please check back later for exciting travel packages.</p>
        </div>
      )}
    </div>
  );
}

export default PackageList;
