import {NextResponse} from "next/server";

type EnquiryPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as EnquiryPayload;
  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please complete your name, email, and message before submitting.",
      },
      {status: 400},
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks. Your enquiry has been received and the clinic team will be in touch soon.",
  });
}
