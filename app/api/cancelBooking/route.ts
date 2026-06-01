import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await client.connect();

    const db = client.db("airlineDB");
    const body = await request.json();

    const { bookingRef } = body;

    if (!bookingRef) {
      return NextResponse.json({
        message: "Booking reference is required",
      });
    }

    const result = await db.collection("schedules").updateOne(
      { "bookings.bookingRef": bookingRef },
      {
        $pull: {
          bookings: { bookingRef },
        },
      } as any
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({
        message: "Booking not found",
      });
    }

    return NextResponse.json({
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    return NextResponse.json({
      message: "Cancel booking failed",
      error: String(error),
    });
  }
}