import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await client.connect();

    const db = client.db("airlineDB");

    await db.collection("airports").deleteMany({});

    await db.collection("airports").insertMany([
      {
        code: "NZNE",
        name: "Dairy Flat Airport",
        city: "Auckland",
        country: "New Zealand",
        timezone: "Pacific/Auckland",
      },
      {
        code: "YSSY",
        name: "Sydney Airport",
        city: "Sydney",
        country: "Australia",
        timezone: "Australia/Sydney",
      },
      {
        code: "NZRO",
        name: "Rotorua Airport",
        city: "Rotorua",
        country: "New Zealand",
        timezone: "Pacific/Auckland",
      },
      {
        code: "NZGB",
        name: "Claris Airport",
        city: "Great Barrier Island",
        country: "New Zealand",
        timezone: "Pacific/Auckland",
      },
      {
        code: "NZCI",
        name: "Tuuta Airport",
        city: "Chatham Islands",
        country: "New Zealand",
        timezone: "Pacific/Chatham",
      },
      {
        code: "NZTL",
        name: "Lake Tekapo Airport",
        city: "Lake Tekapo",
        country: "New Zealand",
        timezone: "Pacific/Auckland",
      },
    ]);

    return NextResponse.json({
      message: "Airport seed data inserted successfully",
    });
  } catch (error) {
    return NextResponse.json({
      message: "Seed failed",
      error: String(error),
    });
  }
}