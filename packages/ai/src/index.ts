import type { ExperienceInput } from "@bob/shared";

export type AiGenerationRequest = {
  input: ExperienceInput;
  modelHint?: string;
};

export type AiGenerationResult = {
  normalizedPrompt: string;
  notes: string[];
};

export async function prepareGenerationRequest(request: AiGenerationRequest): Promise<AiGenerationResult> {
  return {
    normalizedPrompt: [
      `Brand: ${request.input.brandName}`,
      `Industry: ${request.input.industry}`,
      `Mood: ${request.input.mood}`,
      `Scene: ${request.input.sceneStyle}`,
      `Motion: ${request.input.motionStyle}`,
      `Prompt: ${request.input.description}`
    ].join("\n"),
    notes: ["AI provider adapter will be connected after schemas and preview are stable."]
  };
}

