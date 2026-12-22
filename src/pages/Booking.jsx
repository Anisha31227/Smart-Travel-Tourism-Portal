
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";
import "../styles/Booking.css";

function Booking() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  if (!destination) {
    return (
      <div className="booking-not-found">
        <h2>Destination Not Found!</h2>
        <Link to="/destinations" className="booking-btn">
          Back to Destinations
        </Link>
      </div>
    );
  }

  const handleBooking = (e) => {
    e.preventDefault();

    const newBooking = {
      id: Date.now(),
      name,
      email,
      mobile,
      travelDate,
      destination: destination.name,
      price: destination.price
    };

    const savedBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    savedBookings.push(newBooking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(savedBookings)
    );

    setBookingId(newBooking.id);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-success-page">
        <div className="booking-success-card">

          <div className="success-icon">
            <span>✓</span>
          </div>

          <p className="success-label">BOOKING CONFIRMED</p>

          <h1>Booking Submitted Successfully!</h1>

          <p className="success-message">
            Thank you, {name}! Your trip booking has been
            received successfully.
          </p>

          <div className="booking-reference">
            <span>Booking Reference ID</span>
            <strong>#{bookingId}</strong>
          </div>

          <div className="confirmation-destination">
            <img
              src={destination.image}
              alt={destination.name}
              className="confirmation-image"
            />

            <div>
              <span className="detail-label">YOUR DESTINATION</span>
              <h2>{destination.name}</h2>
              <p>{destination.location}</p>
            </div>
          </div>

          <div className="booking-summary">
            <h3>Booking Details</h3>

            <div className="summary-row">
              <span>Full Name</span>
              <strong>{name}</strong>
            </div>

            <div className="summary-row">
              <span>Email Address</span>
              <strong>{email}</strong>
            </div>

            <div className="summary-row">
              <span>Mobile Number</span>
              <strong>{mobile}</strong>
            </div>

            <div className="summary-row">
              <span>Travel Date</span>
              <strong>
                {new Date(travelDate + "T00:00:00").toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric"
                  })}
              </strong>
            </div>

            <div className="summary-price">
              <span>Estimated Price</span>
              <strong>₹{destination.price}</strong>
            </div>
          </div>

          <p className="contact-note">
            We will contact you at {email} regarding your booking.
          </p>

          <div className="confirmation-actions">
            <Link to="/destinations" className="booking-btn">
              Back to Destinations
            </Link>

            <button
              type="button"
              className="print-btn"
              onClick={() => window.print()}
            >
              Print Booking
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">

      <div className="booking-container">

        <div className="booking-heading">
          <p>PLAN YOUR NEXT ADVENTURE</p>
          <h1>Book Your Trip</h1>
          <span>
            Complete your details and get ready for your journey.
          </span>
        </div>

        <div className="booking-content">

          <div className="booking-destination-card">
            <img
              src={destination.image}
              alt={destination.name}
            />

            <div className="destination-card-content">
              <span className="detail-label">SELECTED DESTINATION</span>
              <h2>{destination.name}</h2>
              <p>{destination.location}</p>

              <div className="destination-price">
                <span>Estimated Price</span>
                <strong>₹{destination.price}</strong>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleBooking}
            className="booking-form"
          >
            <h2>Your Booking Details</h2>
            <p>Enter your information below.</p>

            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter 10 digit mobile number"
              pattern="[0-9]{10}"
              title="Enter a valid 10 digit mobile number"
              required
            />

            <label>Travel Date</label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              required
            />

            <button type="submit" className="booking-submit-btn">
              Confirm Booking
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Booking;
