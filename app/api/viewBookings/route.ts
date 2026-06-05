import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    await client.connect();

    const db = client.db("airlineDB");
    const { searchParams } = new URL(request.url);
    const passengerName = searchParams.get("passengerName");
    const bookingRef = searchParams.get("bookingRef");

    const schedules = await db.collection("schedules").find({}).toArray();

    let bookings = schedules.flatMap((flight: any) =>
      flight.bookings.map((booking: any) => ({
        flightNumber: flight.flightNumber,
        origin: flight.origin,
        destination: flight.destination,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        price: flight.price,
        bookingRef: booking.bookingRef,
        passengerName: booking.passengerName,
        status: booking.status,
      }))
    );

    if (bookingRef) {
      bookings = bookings.filter(
        (booking: any) =>
          booking.bookingRef === bookingRef
      );
    }
    else if (passengerName) {
      bookings = bookings.filter(
        (booking: any) =>
          booking.passengerName === passengerName
      );
    }

    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({
      message: "Failed to fetch bookings",
      error: String(error),
    });
  }
}