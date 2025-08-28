// BookingSection.jsx
import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Booking.css";

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    contact: "",
    email: "",
    trip: "",
    people: 1,
    date: "",
    location: "",
    travelMethod: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Use your EmailJS details
    emailjs
      .send(
        "service_o8xvao4", 
        "template_sals76q", 
        formData,
        "0ldhRwc90M4VrmHa3"
      )
      .then(
        (result) => {
           console.log(result.text);
          alert("✅ Your booking request has been submitted! Our Team will contact with you soon.");
        },
        (error) => {
         console.log(error.text);
          alert("❌ Something went wrong. Please try again.");
        }
      );
  };

  return (
    <section className="booking-section">
      <h2 className="booking-title">Book Your Adventure</h2>
      <p className="booking-subtitle">
        Plan your journey with <span>The Wild Path</span>
      </p>

      <form className="booking-form" onSubmit={handleSubmit}>
        {/* Row 1 */}
        <div className="form-row">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>WhatsApp Number</label>
            <input
              type="tel"
              name="whatsapp"
              required
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="Enter your WhatsApp number"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="form-row">
          <div className="form-group">
            <label>Contact Number</label>
            <input
              type="tel"
              name="contact"
              required
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter your contact number"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="form-row">
          <div className="form-group">
            <label>Current Location</label>
            <input
              type="text"
              name="location"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your current location"
            />
          </div>

          <div className="form-group">
            <label>Travel Method</label>
            <select
              name="travelMethod"
              required
              value={formData.travelMethod}
              onChange={handleChange}
            >
              <option value="">-- Select Method --</option>
              <option value="car">Car</option>
              <option value="bus">Bus</option>
            </select>
          </div>
        </div>

        {/* Row 4 */}
        <div className="form-row">
          <div className="form-group">
            <label>Number of People</label>
            <input
              type="number"
              name="people"
              min="1"
              value={formData.people}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* City Dropdown */}
        <div className="form-group">
          <label>Select City</label>
          <select
            name="trip"
            required
            value={formData.trip}
            onChange={handleChange}
          >
            <option value="">-- Choose a City --</option>
            {/* keep your full HP cities list */}
            <option value="shimla">Shimla</option>
            <option value="dharamsala">Dharamsala</option>
            <option value="solan">Solan</option>
            <option value="manali">Manali</option>
            <option value="kullu">Kullu</option>
            <option value="mndi">Mandi</option>
            <option value="chamba">Chamba</option>
            <option value="bilaspur">Bilaspur</option>
            <option value="kangra">Kangra</option>
            <option value="hamirpur">Hamirpur</option>
            <option value="una">Una</option>
            <option value="palampur">Palampur</option>
            {/* add the rest from your list */}
          </select>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label>Special Requests</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any special requirements?"
          />
        </div>

        <button type="submit" className="booking-btn">
          Submit Booking
        </button>
      </form>
    </section>
  );
};

export default BookingSection;
