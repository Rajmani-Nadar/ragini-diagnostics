import { NextResponse } from "next/server";
import { appointmentUpdateSchema } from "@/lib/appointment";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };
export async function PATCH(request: Request, { params }: Context) {
  try {
    const { id } = await params;
    const payload = appointmentUpdateSchema.parse(await request.json());
    const appointment = await prisma.appointment.update({
      where: { id },
      data: payload,
    });
    return NextResponse.json({ appointment });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError")
      return NextResponse.json({ error: "Invalid update." }, { status: 400 });
    return NextResponse.json(
      { error: "Appointment not found or unavailable." },
      { status: 404 },
    );
  }
}
export async function DELETE(_request: Request, { params }: Context) {
  try {
    const { id } = await params;
    await prisma.appointment.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json(
      { error: "Appointment not found or unavailable." },
      { status: 404 },
    );
  }
}
