"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const bookingRef = searchParams.get("bookingRef");

  const [invoice, setInvoice] = useState<any>(null);

  useEffect(() => {
    const loadInvoice = async () => {
      if (!bookingRef) return;

      const res = await fetch(
        `/api/invoice?bookingRef=${bookingRef}`
      );

      const data = await res.json();
      setInvoice(data);
    };

    loadInvoice();
  }, [bookingRef]);

  const formatDate = (dateText: string) => {
    return new Date(dateText).toLocaleString("en-NZ", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (!invoice) {
    return (
      <div
        style={{
          padding: "50px",
          textAlign: "center",
          fontFamily: "Arial",
        }}
      >
        Loading confirmation...
      </div>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#eef6ff",
        fontFamily: "Arial",
        padding: "50px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          backgroundColor: "white",
          color: "#1e293b",
          borderRadius: "20px",
          padding: "35px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          borderTop: "6px solid #22c55e",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#dcfce7",
            color: "#16a34a",
            padding: "10px 18px",
            borderRadius: "999px",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          ✓ Booking Confirmed
        </div>

        <h2
          style={{
            color: "#2563eb",
            marginBottom: "5px",
          }}
        >
          Dairy Flat Airways
        </h2>

        <p
          style={{
            fontStyle: "italic",
            color: "#64748b",
          }}
        >
          Where journeys take flight.
        </p>

        <hr style={{ margin: "20px 0" }} />

        <div
          style={{
            lineHeight: "2",
            fontSize: "18px",
          }}
        >
          <p><b>Booking Ref:</b> {invoice.bookingRef}</p>
          <p><b>Passenger:</b> {invoice.passengerName}</p>
          <p><b>Flight:</b> {invoice.flightNumber}</p>
          <p><b>Route:</b> {invoice.origin} → {invoice.destination}</p>
          <p><b>Aircraft:</b> {invoice.aircraft}</p>
          <p><b>Departure:</b> {formatDate(invoice.departureTime)}</p>
          <p><b>Arrival:</b> {formatDate(invoice.arrivalTime)}</p>
          <p><b>Status:</b> {invoice.status}</p>
        </div>

        <h2
          style={{
            marginTop: "20px",
            color: "#0f172a",
          }}
        >
          Total: ${invoice.price}
        </h2>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => (window.location.href = "/")}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            Back Home
          </button>

          <button
            onClick={() =>
              (window.location.href =
                `/?view=${invoice.passengerName}`)
            }
            style={{
              backgroundColor: "#f59e0b",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            View My Bookings
          </button>
        </div>
      </div>
    </main>
  );
}