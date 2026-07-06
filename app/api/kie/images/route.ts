import {NextResponse} from "next/server";

import {buildCallbackUrl, getWorkflowBySlug, isKieConfigured, kieRequestSchema, submitKieTask} from "@/lib/kie";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = kieRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid payload.",
      },
      {status: 400}
    );
  }

  const workflow = getWorkflowBySlug(parsed.data.workflowSlug);
  if (!workflow) {
    return NextResponse.json({ok: false, error: "Unknown Kie workflow."}, {status: 404});
  }

  if (!isKieConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "KIE_API_KEY is missing. Add it to .env.local to enable live task submission.",
      },
      {status: 503}
    );
  }

  try {
    const callbackUrl = await buildCallbackUrl();
    const input =
      workflow.model === "google/nano-banana-edit"
        ? {
            prompt: parsed.data.prompt,
            image_url: parsed.data.referenceImageUrl,
          }
        : {
            prompt: parsed.data.prompt,
          };

    const response = await submitKieTask({
      model: workflow.model,
      callBackUrl: callbackUrl,
      input,
    });

    const taskId = response?.data?.taskId ?? response?.taskId;

    return NextResponse.json({
      ok: true,
      taskId,
      callbackUrl,
      pollUrl: taskId ? `/api/kie/tasks/${taskId}` : null,
      workflow: workflow.slug,
      kieResponse: response,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unknown Kie submission error.",
      },
      {status: 502}
    );
  }
}
