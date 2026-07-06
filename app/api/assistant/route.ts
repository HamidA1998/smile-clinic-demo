import {NextResponse} from "next/server";
import {z} from "zod";

import {buildAssistantReply} from "@/lib/assistant";

const requestSchema = z.object({
  message: z.string().min(2),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ok: false, error: "Message is required."}, {status: 400});
  }

  const reply = buildAssistantReply(parsed.data.message);

  return NextResponse.json({
    ok: true,
    ...reply,
  });
}
