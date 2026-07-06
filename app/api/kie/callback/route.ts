import {NextResponse} from "next/server";

import {verifyCallbackToken} from "@/lib/kie";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");

  if (!verifyCallbackToken(token)) {
    return NextResponse.json({ok: false, error: "Invalid callback token."}, {status: 401});
  }

  const payload = await request.json();

  // In production on Vercel, persist this to a durable store such as Postgres or KV.
  console.log("Kie callback payload", payload);

  return NextResponse.json({ok: true, received: true});
}
