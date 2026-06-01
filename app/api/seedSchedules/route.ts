import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

type Schedule = {
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  aircraft: string;
  capacity: number;
  price: number;
  bookings: any[];
};

export async function GET() {
  try {
    await client.connect();

    const db = client.db("airlineDB");

    await db.collection("schedules").deleteMany({});

    const schedules: Schedule[] = [];

    const addFlight = (
      flightNumber: string,
      origin: string,
      destination: string,
      departureTime: string,
      arrivalTime: string,
      aircraft: string,
      capacity: number,
      price: number
    ) => {
      schedules.push({
        flightNumber,
        origin,
        destination,
        departureTime,
        arrivalTime,
        aircraft,
        capacity,
        price,
        bookings: [],
      });
    };

    // 4 weeks of schedules
    for (let week = 0; week < 4; week++) {
      const dayOffset = week * 7;

      // Sydney prestige service
      addFlight(
        `SJ${week + 1}01`,
        "NZNE",
        "YSSY",
        `2026-06-${String(5 + dayOffset).padStart(2, "0")}T10:00:00+12:00`,
        `2026-06-${String(5 + dayOffset).padStart(2, "0")}T12:30:00+10:00`,
        "SyberJet SJ30i",
        6,
        1200
      );

      addFlight(
        `SJ${week + 1}02`,
        "YSSY",
        "NZNE",
        `2026-06-${String(7 + dayOffset).padStart(2, "0")}T15:00:00+10:00`,
        `2026-06-${String(7 + dayOffset).padStart(2, "0")}T20:30:00+12:00`,
        "SyberJet SJ30i",
        6,
        1200
      );

      // Rotorua shuttle Monday-Friday, two return trips daily
      for (let d = 1; d <= 5; d++) {
        const date = String(1 + dayOffset + d - 1).padStart(2, "0");

        addFlight(
          `CF${week + 1}${d}1`,
          "NZNE",
          "NZRO",
          `2026-06-${date}T07:00:00+12:00`,
          `2026-06-${date}T08:00:00+12:00`,
          "Cirrus SF50",
          4,
          280
        );

        addFlight(
          `CF${week + 1}${d}2`,
          "NZRO",
          "NZNE",
          `2026-06-${date}T08:45:00+12:00`,
          `2026-06-${date}T09:45:00+12:00`,
          "Cirrus SF50",
          4,
          280
        );

        addFlight(
          `CF${week + 1}${d}3`,
          "NZNE",
          "NZRO",
          `2026-06-${date}T16:30:00+12:00`,
          `2026-06-${date}T17:30:00+12:00`,
          "Cirrus SF50",
          4,
          280
        );

        addFlight(
          `CF${week + 1}${d}4`,
          "NZRO",
          "NZNE",
          `2026-06-${date}T18:15:00+12:00`,
          `2026-06-${date}T19:15:00+12:00`,
          "Cirrus SF50",
          4,
          280
        );
      }

      // Great Barrier / Claris
      const clarisOutDays = [1, 3, 5]; // Mon, Wed, Fri
      const clarisBackDays = [2, 4, 6]; // Tue, Thu, Sat

      clarisOutDays.forEach((d, index) => {
        const date = String(1 + dayOffset + d - 1).padStart(2, "0");

        addFlight(
          `GB${week + 1}${index + 1}A`,
          "NZNE",
          "NZGB",
          `2026-06-${date}T09:00:00+12:00`,
          `2026-06-${date}T09:45:00+12:00`,
          "Cirrus SF50",
          4,
          220
        );
      });

      clarisBackDays.forEach((d, index) => {
        const date = String(1 + dayOffset + d - 1).padStart(2, "0");

        addFlight(
          `GB${week + 1}${index + 1}B`,
          "NZGB",
          "NZNE",
          `2026-06-${date}T10:30:00+12:00`,
          `2026-06-${date}T11:15:00+12:00`,
          "Cirrus SF50",
          4,
          220
        );
      });

      // Chatham Islands / Tuuta
      const chathamOutDays = [2, 5]; // Tue, Fri
      const chathamBackDays = [3, 6]; // Wed, Sat

      chathamOutDays.forEach((d, index) => {
        const date = String(1 + dayOffset + d - 1).padStart(2, "0");

        addFlight(
          `HJ${week + 1}${index + 1}A`,
          "NZNE",
          "NZCI",
          `2026-06-${date}T09:30:00+12:00`,
          `2026-06-${date}T12:15:00+12:45`,
          "HondaJet Elite",
          5,
          950
        );
      });

      chathamBackDays.forEach((d, index) => {
        const date = String(1 + dayOffset + d - 1).padStart(2, "0");

        addFlight(
          `HJ${week + 1}${index + 1}B`,
          "NZCI",
          "NZNE",
          `2026-06-${date}T13:30:00+12:45`,
          `2026-06-${date}T16:30:00+12:00`,
          "HondaJet Elite",
          5,
          950
        );
      });

      // Lake Tekapo
      addFlight(
        `LT${week + 1}01`,
        "NZNE",
        "NZTL",
        `2026-06-${String(1 + dayOffset).padStart(2, "0")}T11:00:00+12:00`,
        `2026-06-${String(1 + dayOffset).padStart(2, "0")}T12:30:00+12:00`,
        "HondaJet Elite",
        5,
        650
      );

      addFlight(
        `LT${week + 1}02`,
        "NZTL",
        "NZNE",
        `2026-06-${String(2 + dayOffset).padStart(2, "0")}T13:00:00+12:00`,
        `2026-06-${String(2 + dayOffset).padStart(2, "0")}T14:30:00+12:00`,
        "HondaJet Elite",
        5,
        650
      );
    }

    await db.collection("schedules").insertMany(schedules);

    return NextResponse.json({
      message: "Multi-week schedule seed data inserted successfully",
      totalFlights: schedules.length,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Schedule seed failed",
      error: String(error),
    });
  }
}