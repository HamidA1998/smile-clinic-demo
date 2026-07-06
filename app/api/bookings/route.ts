import {NextResponse} from "next/server";
import {z} from "zod";

const bookingSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  appointmentType: z.string().min(2),
  urgency: z.string().min(2),
  preferredTime: z.string().min(2),
  notes: z.string().min(8),
  callbackRequested: z.boolean().optional(),
  whatsappOk: z.boolean().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {ok: false, message: "Please complete the required booking fields."},
      {status: 400}
    );
  }

  const callbackRequested = parsed.data.callbackRequested ? " A call-back has been requested." : "";

  return NextResponse.json({
    ok: true,
    message: `Booking request received for ${parsed.data.appointmentType}.${callbackRequested}`,
  });
}
