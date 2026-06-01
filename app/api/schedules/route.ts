import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    await client.connect();

    const db = client.db("airlineDB");

    const { searchParams } = new URL(request.url);

    const orig = searchParams.get("orig");
    const dest = searchParams.get("dest");
    const date1 = searchParams.get("date1");
    const date2 = searchParams.get("date2");

    const query: any = {};

    if (orig) {
      query.origin = orig;
    }

    if (dest) {
      query.destination = dest;
    }

    if (date1 && date2) {
      query.departureTime = {
        $gte: date1,
        $lte: date2 + "T23:59:59",
      };
    }

    const schedules = await db
      .collection("schedules")
      .find(query)
      .sort({ departureTime: 1 })
      .toArray();

    return NextResponse.json(schedules);
  } catch (error) {
    return NextResponse.json({
      message: "Search failed",
      error: String(error),
    });
  }
}