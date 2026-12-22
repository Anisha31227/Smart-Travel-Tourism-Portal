
import PackageList from "../components/PackageList";
import "../styles/Package.css";

function Packages() {
  return (
    <div className="packages-page">

      <h1>Explore Our Tour Packages</h1>

      <p className="package-description">
        Choose your favourite tour package and enjoy your journey.
      </p>

      <PackageList />

    </div>
  );
}

export default Packages;
