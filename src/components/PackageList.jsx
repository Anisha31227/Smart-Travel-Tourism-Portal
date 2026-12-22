
import packages from "../data/packages.json";
import PackageCard from "./PackageCard";

function PackageList() {
  return (
    <div className="package-list">

      {packages.map((tourPackage) => (
        <PackageCard
          key={tourPackage.id}
          name={tourPackage.name}
          image={tourPackage.image}
          duration={tourPackage.duration}
          description={tourPackage.description}
          price={tourPackage.price}
        />
      ))}

    </div>
  );
}

export default PackageList;
