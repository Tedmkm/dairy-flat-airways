import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    await client.connect();

    const db = client.db("airlineDB");
    const { searchParams } = new URL(request.url);
    const bookingRef = searchParams.get("bookingRef");

    if (!bookingRef) {
      return NextResponse.json({
        message: "Booking reference is required",
      });
    }

    const flight = await db.collection("schedules").findOne({
      "bookings.bookingRef": bookingRef,
    });

    if (!flight) {
      return NextResponse.json({
        message: "Booking not found",
      });
    }

    const booking = flight.bookings.find(
      (b: any) => b.bookingRef === bookingRef
    );

    return NextResponse.json({
      bookingRef: booking.bookingRef,
      passengerName: booking.passengerName,
      status: booking.status,
      flightNumber: flight.flightNumber,
      origin: flight.origin,
      destination: flight.destination,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      aircraft: flight.aircraft,
      price: flight.price,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Invoice failed",
      error: String(error),
    });
  }
}