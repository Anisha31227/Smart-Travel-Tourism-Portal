
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    setBookings(savedBookings);
  }, []);

  const cancelBooking = (id) => {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );
  };

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );
  };

  return (
    <div className="my-bookings-page">

      <div className="my-bookings-container">

        <div className="my-bookings-heading">
          <p>YOUR TRAVEL JOURNEY</p>
          <h1>My Bookings</h1>
          <span>
            Manage your trips and view your booking details.
          </span>
        </div>

        {bookings.length > 0 ? (

          <>
            <div className="booking-count">
              <h3>Your Reservations</h3>
              <span>{bookings.length} Booking(s)</span>
            </div>

            <div className="my-booking-list">

              {bookings.map((booking) => (

                <div className="my-booking-card" key={booking.id}>

                  <div className="my-booking-top">
                    <div>
                      <span className="booking-status">
                        BOOKING CONFIRMED
                      </span>

                      <h2>{booking.destination}</h2>
                    </div>

                    <div className="booking-price">
                      <span>Estimated Price</span>
                      <strong>₹{booking.price}</strong>
                    </div>
                  </div>

                  <div className="my-booking-divider"></div>

                  <div className="my-booking-details">

                    <div className="my-booking-detail">
                      <span>Booking ID</span>
                      <strong>#{booking.id}</strong>
                    </div>

                    <div className="my-booking-detail">
                      <span>Full Name</span>
                      <strong>{booking.name}</strong>
                    </div>

                    <div className="my-booking-detail">
                      <span>Email Address</span>
                      <strong>{booking.email}</strong>
                    </div>

                    <div className="my-booking-detail">
                      <span>Mobile Number</span>
                      <strong>{booking.mobile}</strong>
                    </div>

                    <div className="my-booking-detail">
                      <span>Travel Date</span>
                      <strong>{formatDate(booking.travelDate)}</strong>
                    </div>

                  </div>

                  <div className="my-booking-footer">
                    <span>Your trip details are saved.</span>

                    <button
                      className="cancel-booking-btn"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  </div>

                </div>

              ))}

            </div>
          </>

        ) : (

          <div className="no-bookings">

            <div className="no-bookings-icon">!</div>

            <h2>No Bookings Found</h2>

            <p>
              You haven't booked any trips yet.
              Start exploring and plan your next adventure!
            </p>

            <Link to="/destinations" className="explore-bookings-btn">
              Explore Destinations
            </Link>

          </div>

        )}

      </div>

    </div>
  );
}

export default MyBookings;
