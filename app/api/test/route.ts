import client from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await client.connect();

    return NextResponse.json({
      message: "MongoDB connected successfully",
    });
  } catch (error) {
    return NextResponse.json({
      message: "Connection failed",
      error: String(error),
    });
  }
}