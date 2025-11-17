import React, { useState } from "react";
import BookingForm from "../Components/BookingForm";
import ConfirmedBooking from "../Components/ConfirmedBooking";
import Header from "../Components/Header";

function BookingPage() {
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  return (
    <div>
      <Header />
      {!bookingConfirmed ? (
        <BookingForm onConfirm={() => setBookingConfirmed(true)} />
      ) : (
        <ConfirmedBooking />
      )}
    </div>
  );
}

export default BookingPage;
