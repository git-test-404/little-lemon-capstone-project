import React, { useReducer } from "react";
import { bookingReducer } from "../state/bookingReducer";

const defaultBookingData = {
  availableDates: "",
  availableTimes: "17:00",
  guests: 1,
  occasion: "Birthday",
};

export const BookingForm = () => {
  const [bookingData, dispatch] = useReducer(
    bookingReducer,
    defaultBookingData,
  );

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Reservation form"
      style={{
        display: "grid",
        maxWidth: "200px",
        gap: "20px",
      }}
    >
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        value={bookingData.availableDates}
        required
        aria-required="true"
        onChange={(e) =>
          dispatch({ type: "SET_DATE", payload: e.target.value })
        }
      />

      <label htmlFor="res-time">Choose time</label>
      <select
        id="res-time"
        value={bookingData.availableTimes}
        aria-required="true"
        onChange={(e) =>
          dispatch({ type: "UpdateTimes", payload: e.target.value })
        }
      >
        <option>17:00</option>
        <option>18:00</option>
        <option>19:00</option>
        <option>20:00</option>
        <option>21:00</option>
        <option>22:00</option>
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        placeholder="1"
        min="1"
        max="10"
        value={bookingData.guests}
        aria-required="true"
        onChange={(e) =>
          dispatch({ type: "SET_GUESTS", payload: Number(e.target.value) })
        }
      />

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={bookingData.occasion}
        aria-required="true"
        onChange={(e) =>
          dispatch({ type: "SET_OCCASION", payload: e.target.value })
        }
      >
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <input
        className="btn p-btn"
        type="submit"
        value="Make Your Reservation"
        aria-label="Submit reservation"
      />
    </form>
  );
};

export default BookingForm;
