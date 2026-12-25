

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "AI Dubbing Backend is connected!",
    status: "Ready for integration",
  });
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.language) {
      return NextResponse.json(
        { success: false, message: "Please select a language." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Backend received your request.",
      language: data.language,
      status: "AI processing not connected yet",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 }
    );
  }
}
