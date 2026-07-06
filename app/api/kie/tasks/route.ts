import {NextResponse} from "next/server";

import kieWorkflow from "@/config/kie-ai-workflow.json";
import {buildCallbackUrl, getWorkflowBySlug, isKieConfigured, kieRequestSchema, submitKieTask} from "@/lib/kie";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = kieRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Invalid request body.",
      },
      {status: 400}
    );
  }

  const workflow = getWorkflowBySlug(parsed.data.workflowSlug);
  if (!workflow) {
    return NextResponse.json({ok: false, message: "Unknown Kie workflow."}, {status: 404});
  }

  if (!isKieConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message: "KIE_API_KEY is missing. Add it to .env.local to enable live task submission.",
      },
      {status: 503}
    );
  }

  try {
    const callbackUrl = await buildCallbackUrl();
    const result = await submitKieTask({
      model: workflow.model,
      callBackUrl: callbackUrl,
      input:
        workflow.model === "google/nano-banana-edit"
          ? {
              prompt: parsed.data.prompt,
              image_url: parsed.data.referenceImageUrl,
            }
          : {
              prompt: parsed.data.prompt,
            },
    });

    return NextResponse.json({
      ok: true,
      message: "Kie.ai task created.",
      data: result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Unable to create Kie.ai task.",
      },
      {status: 500}
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Kie workflow loaded.",
    data: kieWorkflow,
  });
}
