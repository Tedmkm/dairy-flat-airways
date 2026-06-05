"use client";

import { useState } from "react";

export default function Home() {
  const [orig, setOrig] = useState("");
  const [dest, setDest] = useState("");
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [results, setResults] = useState<any[]>([]);

  const [bookingPassengerName, setBookingPassengerName] = useState("");
  const [viewPassengerName, setViewPassengerName] = useState("");

  const [bookings, setBookings] = useState<any[]>([]);
  const [showBookings, setShowBookings] = useState(false);
  const [invoice, setInvoice] = useState<any>(null);

  const searchFlights = async () => {
    setInvoice(null);
    setShowBookings(false);

    const res = await fetch(
      `/api/schedules?orig=${orig}&dest=${dest}&date1=${date1}&date2=${date2}`
    );

    const data = await res.json();

    if (Array.isArray(data)) {
      setResults(data);
    } else {
      setResults([]);
      alert(data.message || "Failed to load flights");
    }
  };

  const viewBookings = async () => {
    if (showBookings) {
      setShowBookings(false);
      return;
    }
  
    let url = "/api/viewBookings";

    if (viewPassengerName.startsWith("BK")) {
      url = `/api/viewBookings?bookingRef=${viewPassengerName}`;
    }
    else if (viewPassengerName) {
      url = `/api/viewBookings?passengerName=${viewPassengerName}`;
    }
  
    const res = await fetch(url);
    const data = await res.json();
  
    setBookings(data);
    setShowBookings(true);
  };

  const bookFlight = async (flightNumber: string) => {
    const name = prompt("Enter Passenger Name or Booking Ref:");
  
    if (!name) {
      alert("Passenger Name or Booking Ref is required");
      return;
    }
  
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        flightNumber,
        passengerName: name,
      }),
    });
  
    const data = await res.json();
    alert(data.message);
  
    if (data.message === "Booking created successfully") {
      window.location.href = `/confirmation?bookingRef=${data.bookingRef}`;
    }
  };

  const formatDate = (dateText: string) => {
    return new Date(dateText).toLocaleString("en-NZ", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const cancelBooking = async (bookingRef: string) => {
    const res = await fetch("/api/cancelBooking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ bookingRef }),
    });

    const data = await res.json();
    alert(data.message);
    viewBookings();
    searchFlights();
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    color: "#1e293b",
    backgroundColor: "white",
    fontSize: "16px",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#eef6ff",
        fontFamily: "Arial",
      }}
    >
      <section
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "70px 40px 130px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "46px" }}>✈️</span>
          <h1 style={{ fontSize: "44px", fontWeight: "bold" }}>Dairy Flat Airways</h1>
        </div>

        <p style={{ fontSize: "20px", fontStyle: "italic" }}>
          Where journeys take flight.
        </p>
      </section>

      <section
        style={{
          maxWidth: "1000px",
          margin: "-80px auto 40px",
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
          color: "#1e293b",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#1d4ed8" }}>
          Search Flights
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr",
            gap: "18px",
          }}
        >
          <div>
            <label>
              <b>Origin</b>
            </label>
            <select
              value={orig}
              onChange={(e) => setOrig(e.target.value)}
              style={inputStyle}
            >
              <option value="">Select origin</option>
              <option value="NZNE">NZNE - Dairy Flat</option>
              <option value="YSSY">YSSY - Sydney</option>
              <option value="NZRO">NZRO - Rotorua</option>
              <option value="NZGB">NZGB - Claris</option>
              <option value="NZCI">NZCI - Tuuta</option>
              <option value="NZTL">NZTL - Lake Tekapo</option>
            </select>
          </div>

          <div>
            <label>
              <b>Destination</b>
            </label>
            <select
              value={dest}
              onChange={(e) => setDest(e.target.value)}
              style={inputStyle}
            >
              <option value="">Select destination</option>
              <option value="NZNE">NZNE - Dairy Flat</option>
              <option value="YSSY">YSSY - Sydney</option>
              <option value="NZRO">NZRO - Rotorua</option>
              <option value="NZGB">NZGB - Claris</option>
              <option value="NZCI">NZCI - Tuuta</option>
              <option value="NZTL">NZTL - Lake Tekapo</option>
            </select>
          </div>

          <div>
            <label>
              <b>From Date</b>
            </label>
            <input
              type="date"
              value={date1}
              onChange={(e) => setDate1(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div>
            <label>
              <b>To Date</b>
            </label>
            <input
              type="date"
              value={date2}
              onChange={(e) => setDate2(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <button
          onClick={searchFlights}
          style={{
            marginTop: "25px",
            width: "100%",
            backgroundColor: "#2563eb",
            color: "white",
            padding: "15px",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Search Flights
        </button>
      </section>

      {invoice && (
        <section
          style={{
            maxWidth: "1000px",
            margin: "0 auto 40px",
            color: "#1e293b",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              borderRadius: "18px",
              boxShadow: "0 8px 22px rgba(0,0,0,0.1)",
              borderLeft: "6px solid #22c55e",
            }}
          >
            <h2 style={{ color: "#16a34a" }}>Booking Confirmed</h2>
            <p>
              <b>Booking Ref:</b> {invoice.bookingRef}
            </p>
            <p>
              <b>Passenger:</b> {invoice.passengerName}
            </p>
            <p>
              <b>Flight:</b> {invoice.flightNumber}
            </p>
            <p>
              <b>Route:</b> {invoice.origin} → {invoice.destination}
            </p>
            <p>
              <b>Aircraft:</b> {invoice.aircraft}
            </p>
            <p>
              <b>Departure:</b> {formatDate(invoice.departureTime)}
            </p>
            <p>
              <b>Arrival:</b> {formatDate(invoice.arrivalTime)}
            </p>
            <p>
              <b>Status:</b> {invoice.status}
            </p>
            <h3>Total: ${invoice.price}</h3>
          </div>
        </section>
      )}

      <section
        style={{
          maxWidth: "1000px",
          margin: "0 auto 40px",
          color: "#1e293b",
        }}
      >
        <h2 style={{ color: "#1d4ed8" }}>Available Flights</h2>

        {results.length === 0 && (
          <p
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            No flights shown yet.
          </p>
        )}

        {results.map((flight) => (
          <div
            key={flight._id}
            style={{
              backgroundColor: "white",
              padding: "22px",
              borderRadius: "16px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              marginBottom: "18px",
            }}
          >
            <h3 style={{ color: "#2563eb" }}>Flight {flight.flightNumber}</h3>
            <p>
              <b>Route:</b> {flight.origin} → {flight.destination}
            </p>
            <p>
              <b>Aircraft:</b> {flight.aircraft}
            </p>
            <p>
              <b>Departure:</b> {formatDate(flight.departureTime)}
            </p>
            <p>
              <b>Arrival:</b> {formatDate(flight.arrivalTime)}
            </p>
            <p>
              <b>Seats:</b> {flight.bookings.length} / {flight.capacity}
            </p>
            <p>
              <b>Price:</b> ${flight.price}
            </p>

            <button
              onClick={() => bookFlight(flight.flightNumber)}
              style={{
                backgroundColor: "#0ea5e9",
                color: "white",
                padding: "10px 18px",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Book Flight
            </button>
          </div>
        ))}
      </section>

      <section
        style={{
          maxWidth: "1000px",
          margin: "0 auto 60px",
          color: "#1e293b",
        }}
      >
        <h2 style={{ color: "#1d4ed8" }}>Manage Bookings</h2>

        <div style={{ marginBottom: "15px" }}>
          <label>
            <b>Passenger Name or Booking Ref</b>
          </label>
          <input
            type="text"
            value={viewPassengerName}
            onChange={(e) => setViewPassengerName(e.target.value)}
            placeholder="Enter passenger name or booking reference"
            style={{
              ...inputStyle,
              maxWidth: "350px",
              display: "block",
              marginTop: "8px",
            }}
          />
        </div>

        <button
          onClick={viewBookings}
          style={{
            backgroundColor: "#f59e0b",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          {showBookings ? "Hide Bookings" : "View Bookings"}
        </button>

        {showBookings &&
          bookings.map((booking) => (
            <div
              key={booking.bookingRef}
              style={{
                backgroundColor: "white",
                padding: "22px",
                borderRadius: "16px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                marginBottom: "18px",
              }}
            >
              <p>
                <b>Booking Ref:</b> {booking.bookingRef}
              </p>
              <p>
                <b>Passenger:</b> {booking.passengerName}
              </p>
              <p>
                <b>Flight:</b> {booking.flightNumber}
              </p>
              <p>
                <b>Route:</b> {booking.origin} → {booking.destination}
              </p>
              <p>
                <b>Status:</b> {booking.status}
              </p>
              <p>
                <b>Price:</b> ${booking.price}
              </p>

              <button
                onClick={() => cancelBooking(booking.bookingRef)}
                style={{
                  backgroundColor: "#ef4444",
                  color: "white",
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Cancel Booking
              </button>
            </div>
          ))}
      </section>
    </main>
  );
}