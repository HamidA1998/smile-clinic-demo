import {NextResponse} from "next/server";

import {reelConfigs} from "@/remotion/data/reels";

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Remotion reel configuration loaded.",
    data: reelConfigs,
  });
}
