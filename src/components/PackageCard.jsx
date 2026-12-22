
function PackageCard(props) {
  return (
    <div className="package-card">

      <img
        src={props.image}
        alt={props.name}
        className="package-image"
      />

      <div className="package-info">

        <h2>{props.name}</h2>

        <p>{props.duration}</p>

        <p>{props.description}</p>

        <h3>Price: ₹{props.price}</h3>

      </div>

    </div>
  );
}

export default PackageCard;
