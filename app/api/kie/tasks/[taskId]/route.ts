import {NextResponse} from "next/server";

import {getKieTask} from "@/lib/kie";

export async function GET(
  _request: Request,
  context: {params: Promise<{taskId: string}>}
) {
  try {
    const {taskId} = await context.params;
    const data = await getKieTask(taskId);

    return NextResponse.json({
      ok: true,
      taskId,
      data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unable to load task details.",
      },
      {status: 500}
    );
  }
}
