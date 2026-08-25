import { NextResponse } from "next/server";
import { appointmentPayloadSchema } from "@/lib/appointment";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const payload = appointmentPayloadSchema.parse(await request.json());
    const appointment = await prisma.appointment.create({ data: payload });
    return NextResponse.json({ appointment }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError")
      return NextResponse.json(
        { error: "Please check the appointment details." },
        { status: 400 },
      );
    console.error("Appointment creation failed", error);
    return NextResponse.json(
      { error: "We could not save your request. Please call our care team." },
      { status: 503 },
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json({
      appointments: await prisma.appointment.findMany({
        orderBy: { appointmentDate: "asc" },
      }),
    });
  } catch (error) {
    console.error("Appointment list failed", error);
    return NextResponse.json(
      { error: "Appointments are temporarily unavailable." },
      { status: 503 },
    );
  }
}
