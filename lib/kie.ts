import {headers} from "next/headers";
import {z} from "zod";

import kieWorkflow from "@/config/kie-ai-workflow.json";
import reelBlueprint from "@/config/remotion-reel-blueprint.json";

const createTaskPath = "/api/v1/jobs/createTask";
const taskDetailsPath = "/api/v1/jobs/recordInfo";

export const kieRequestSchema = z.object({
  workflowSlug: z.string().min(1),
  prompt: z.string().min(12),
  referenceImageUrl: z.string().url().optional(),
});

export type KieRequest = z.infer<typeof kieRequestSchema>;

type MarketTaskPayload = {
  model: string;
  callBackUrl?: string;
  input: Record<string, unknown>;
};

function getApiKey() {
  return process.env.KIE_API_KEY;
}

function getBaseUrl() {
  return process.env.KIE_API_BASE_URL ?? process.env.KIE_BASE_URL ?? "https://api.kie.ai";
}

export function isKieConfigured() {
  return Boolean(getApiKey());
}

export function getWorkflowBySlug(workflowSlug: string) {
  return kieWorkflow.models.find((item) => item.slug === workflowSlug);
}

export function loadKieWorkflow() {
  return kieWorkflow;
}

export function loadReelBlueprint() {
  return reelBlueprint;
}

export async function submitKieTask(payload: MarketTaskPayload) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("KIE_API_KEY is not configured.");
  }

  const response = await fetch(`${getBaseUrl()}${createTaskPath}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.msg ?? "Kie task submission failed.");
  }

  return data;
}

export async function getKieTask(taskId: string) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("KIE_API_KEY is not configured.");
  }

  const url = new URL(`${getBaseUrl()}${taskDetailsPath}`);
  url.searchParams.set("taskId", taskId);

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.msg ?? "Kie task lookup failed.");
  }

  return data;
}

type CreateKieTaskInput = {
  model: string;
  prompt: string;
  imageUrls?: string[];
  callbackUrl?: string;
  imageSize?: string;
  outputFormat?: string;
};

export async function createKieTask(input: CreateKieTaskInput) {
  const callbackUrl = input.callbackUrl ?? (await buildCallbackUrl());

  return submitKieTask({
    model: input.model,
    callBackUrl: callbackUrl,
    input: {
      prompt: input.prompt,
      imageUrls: input.imageUrls,
      imageSize: input.imageSize,
      outputFormat: input.outputFormat,
    },
  });
}

export async function buildCallbackUrl() {
  if (process.env.KIE_CALLBACK_URL) {
    return process.env.KIE_CALLBACK_URL;
  }

  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "localhost:3000";
  const proto = headerStore.get("x-forwarded-proto") ?? "http";
  const callback = new URL(`${proto}://${host}/api/kie/callback`);

  if (process.env.KIE_CALLBACK_TOKEN) {
    callback.searchParams.set("token", process.env.KIE_CALLBACK_TOKEN);
  }

  return callback.toString();
}

export function verifyCallbackToken(token: string | null) {
  const expected = process.env.KIE_CALLBACK_TOKEN;
  if (!expected) {
    return true;
  }

  return token === expected;
}

export function parseResultJson(input: unknown) {
  if (typeof input !== "string") {
    return input;
  }

  try {
    return JSON.parse(input);
  } catch {
    return input;
  }
}
