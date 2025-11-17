import React, { useState } from "react";

function BookingForm({ onConfirm }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { date, time, guests } = formData;

    if (!date || !time || !guests) {
      setError("All fields are required!");
      return;
    }

    if (guests < 1 || guests > 10) {
      setError("Number of guests must be between 1 and 10.");
      return;
    }

    setError("");
    onConfirm();
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <label htmlFor="date">Choose date:</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        aria-label="Choose date"
        required
      />

      <label htmlFor="time">Choose time:</label>
      <select
        id="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        aria-label="Choose time"
        required
      >
        <option value="">Select time</option>
        <option>17:00</option>
        <option>18:00</option>
        <option>19:00</option>
        <option>20:00</option>
        <option>21:00</option>
      </select>

      <label htmlFor="guests">Number of guests:</label>
      <input
        type="number"
        id="guests"
        name="guests"
        min="1"
        max="10"
        value={formData.guests}
        onChange={handleChange}
        aria-label="Number of guests"
        required
      />

      <label htmlFor="occasion">Occasion:</label>
      <select
        id="occasion"
        name="occasion"
        value={formData.occasion}
        onChange={handleChange}
        aria-label="Occasion"
      >
        <option value="">Select occasion</option>
        <option>Birthday</option>
        <option>Anniversary</option>
        <option>Other</option>
      </select>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="submit-btn">
        Confirm Booking
      </button>
    </form>
  );
}

export default BookingForm;
