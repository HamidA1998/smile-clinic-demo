import {NextResponse} from "next/server";

import {reelConfigs} from "@/remotion/data/reels";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {reelId?: string};
  const reel = reelConfigs.find((item) => item.id === body.reelId);

  if (!reel) {
    return NextResponse.json({ok: false, error: "Unknown reel id."}, {status: 404});
  }

  return NextResponse.json({
    ok: true,
    reel,
    command: `npm run video:render:${reel.id.replace("yoursmile-", "")}`,
    note: "This route exposes the render plan. Actual rendering is expected to run through the Remotion CLI or a dedicated render worker.",
  });
}
