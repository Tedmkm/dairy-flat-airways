import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await client.connect();

    const db = client.db("airlineDB");
    const body = await request.json();

    const { flightNumber, passengerName } = body;

    if (!flightNumber || !passengerName) {
      return NextResponse.json({
        message: "Flight number and passenger name are required",
      });
    }

    const flight = await db.collection("schedules").findOne({ flightNumber });

    if (!flight) {
      return NextResponse.json({
        message: "Flight not found",
      });
    }

    if (flight.bookings.length >= flight.capacity) {
      return NextResponse.json({
        message: "Flight is full",
      });
    }

    const bookingRef = "BK" + Date.now();

    const booking = {
      bookingRef,
      passengerName,
      status: "CONFIRMED",
      createdAt: new Date(),
    };

    await db.collection("schedules").updateOne(
      { flightNumber },
      {
        $push: {
          bookings: booking,
        },
      } as any
    );

    return NextResponse.json({
      message: "Booking created successfully",
      bookingRef,
      booking,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Booking failed",
      error: String(error),
    });
  } 
}