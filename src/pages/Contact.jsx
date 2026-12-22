
import { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!destination.trim()) {
      newErrors.destination = "Destination is required";
    }

    if (!travelDate) {
      newErrors.travelDate = "Travel date is required";
    }

    if (!travelers || Number(travelers) < 1) {
      newErrors.travelers = "Enter at least 1 traveler";
    }

    if (!message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const inquiry = {
        id: Date.now(),
        name,
        email,
        destination,
        travelDate,
        travelers,
        message
      };

      const oldMessages = JSON.parse(
        localStorage.getItem("messages") || "[]"
      );

      localStorage.setItem(
        "messages",
        JSON.stringify([...oldMessages, inquiry])
      );

      setSubmitted(true);

      setName("");
      setEmail("");
      setDestination("");
      setTravelDate("");
      setTravelers("");
      setMessage("");
      setErrors({});
    }
  };

  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <span>WE WOULD LOVE TO HEAR FROM YOU</span>
        <h1>Let's Plan Your Next Journey</h1>
        <p>
          Have a destination in mind? Send us your travel inquiry
          and let's make your dream trip happen.
        </p>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="contact-container">

        {/* LEFT CONTACT INFORMATION */}
        <div className="contact-info">

          <span className="contact-small-title">GET IN TOUCH</span>

          <h2>Let's Talk About Your Travel Plans</h2>

          <p className="contact-info-description">
            Share your travel ideas with us. We are here to help
            you plan a memorable journey.
          </p>

          <div className="contact-info-item">
            <div className="contact-info-icon">📍</div>
            <div>
              <h3>Our Location</h3>
              <p>Travel Plaza, New Delhi, India</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">✉</div>
            <div>
              <h3>Email Us</h3>
              <p>support@travelworld.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">☎</div>
            <div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">🌍</div>
            <div>
              <h3>Explore With Us</h3>
              <p>Discover beautiful destinations around the world.</p>
            </div>
          </div>

          <div className="contact-info-note">
            Your next adventure is just one inquiry away!
          </div>

        </div>

        {/* RIGHT INQUIRY FORM */}
        <div className="contact-form-section">

          <div className="contact-form-heading">
            <span>TRAVEL INQUIRY</span>
            <h2>Send Us a Message</h2>
            <p>Fill in your details and tell us about your trip.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="contact-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && (
                <p className="error-message">{errors.name}</p>
              )}
            </div>

            <div className="contact-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <p className="error-message">{errors.email}</p>
              )}
            </div>

            <div className="contact-field">
              <label>Destination</label>
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
              {errors.destination && (
                <p className="error-message">{errors.destination}</p>
              )}
            </div>

            <div className="contact-inline-fields">

              <div className="contact-field">
                <label>Travel Date</label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
                {errors.travelDate && (
                  <p className="error-message">{errors.travelDate}</p>
                )}
              </div>

              <div className="contact-field">
                <label>Number of Travelers</label>
                <input
                  type="number"
                  min="1"
                  placeholder="Enter number of travelers"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                />
                {errors.travelers && (
                  <p className="error-message">{errors.travelers}</p>
                )}
              </div>

            </div>

            <div className="contact-field">
              <label>Your Message</label>
              <textarea
                placeholder="Tell us about your travel plans..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              {errors.message && (
                <p className="error-message">{errors.message}</p>
              )}
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Inquiry <span>→</span>
            </button>

            {submitted && (
              <p className="success-message">
                Inquiry Submitted Successfully!
              </p>
            )}

          </form>
        </div>

      </section>
    </div>
  );
}

export default Contact;
