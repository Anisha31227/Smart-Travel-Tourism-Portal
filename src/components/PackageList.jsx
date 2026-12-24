
import PackageCard from "./PackageCard";

function PackageList(props) {

  const packages = props.packages;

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
            destination={tourPackage.destination}
            highlights={tourPackage.highlights}
          />
        ))
      ) : (
        <div className="no-results">
          <h2>No Tour Packages Found!</h2>
          <p>Try changing your price or duration filters.</p>
        </div>
      )}

    </div>
  );
}

export default PackageList;
