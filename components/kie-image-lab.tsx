"use client";

import {useState, useTransition} from "react";

type KieTaskResponse = {
  ok: boolean;
  taskId?: string;
  pollUrl?: string;
  callbackUrl?: string;
  error?: string;
};

export function KieImageLab() {
  const [status, setStatus] = useState<string>("Ready to submit a Kie.ai image task.");
  const [isPending, startTransition] = useTransition();

  const submit = async (formData: FormData) => {
    setStatus("Submitting image generation task...");

    const response = await fetch("/api/kie/images", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        workflowSlug: formData.get("workflowSlug"),
        prompt: formData.get("prompt"),
        referenceImageUrl: formData.get("referenceImageUrl") || undefined,
      }),
    });

    const data = (await response.json()) as KieTaskResponse;

    if (!response.ok || !data.ok) {
      setStatus(data.error ?? "Task submission failed.");
      return;
    }

    setStatus(`Task created: ${data.taskId}. Poll ${data.pollUrl}`);
  };

  return (
    <div className="kie-lab reveal">
      <div className="section-heading compact">
        <p className="eyebrow">Kie.ai image lab</p>
        <h2>Server-side image task wiring is already in the app.</h2>
        <p className="section-copy">
          This is Vercel-safe scaffolding for Kie.ai task submission, callback handling,
          and status polling. Add your API key to enable live generation.
        </p>
      </div>

      <form
        className="kie-form"
        action={(formData) => {
          startTransition(() => {
            void submit(formData);
          });
        }}
      >
        <label>
          Workflow
          <select name="workflowSlug" defaultValue="nano-banana-campaign-stills">
            <option value="nano-banana-campaign-stills">Nano Banana campaign stills</option>
            <option value="nano-banana-offer-edits">Nano Banana offer edits</option>
          </select>
        </label>
        <label>
          Prompt
          <textarea
            name="prompt"
            defaultValue="Premium Manchester cosmetic dentistry, warm editorial lighting, natural confident smiles, luxury clinical setting"
          />
        </label>
        <label>
          Reference image URL
          <input
            name="referenceImageUrl"
            placeholder="https://static.wixstatic.com/media/..."
            defaultValue="https://static.wixstatic.com/media/c18190_bef4d44f5e274258bbd4010e6f60d82e.png/v1/fit/w_2500,h_1330,al_c/c18190_bef4d44f5e274258bbd4010e6f60d82e.png"
          />
        </label>
        <button className="button" type="submit" disabled={isPending}>
          {isPending ? "Submitting..." : "Create Kie image task"}
        </button>
      </form>

      <p className="kie-status">{status}</p>
    </div>
  );
}
