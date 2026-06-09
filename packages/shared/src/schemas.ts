import { z } from "zod";

export const experienceInputSchema = z.object({
  brandName: z.string().min(1),
  industry: z.string().min(1),
  mood: z.string().min(1),
  description: z.string().min(1),
  colorPreference: z.string().min(1),
  sceneStyle: z.string().min(1),
  motionStyle: z.string().min(1)
});

export const blueprintSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  purpose: z.string(),
  visual: z.string(),
  interaction: z.string()
});

export const experiencePlanSchema = z.object({
  schemaVersion: z.literal("1.0.0"),
  brief: z.object({
    brandName: z.string(),
    industry: z.string(),
    headline: z.string(),
    promise: z.string(),
    audience: z.string(),
    emotion: z.string(),
    positioning: z.string(),
    storyAngle: z.string()
  }),
  blueprint: z.object({
    sections: z.array(blueprintSectionSchema)
  }),
  designSystem: z.object({
    typography: z.object({
      display: z.string(),
      ui: z.string()
    }),
    palette: z.object({
      background: z.string(),
      foreground: z.string(),
      primary: z.string(),
      secondary: z.string(),
      accent: z.string(),
      highlight: z.string()
    }),
    spacing: z.array(z.number())
  }),
  scenePlan: z.object({
    preset: z.string(),
    object: z.string(),
    camera: z.string(),
    lighting: z.string(),
    fallback: z.string()
  }),
  motionTimeline: z.object({
    preset: z.string(),
    load: z.string(),
    scroll: z.string(),
    hover: z.string(),
    reducedMotion: z.string()
  }),
  qa: z.object({
    performanceBudget: z.string(),
    mobileFallback: z.boolean(),
    checks: z.array(z.string())
  })
});

export const generationRequestSchema = z.object({
  input: experienceInputSchema
});

export const projectManifestSchema = z.object({
  schemaVersion: z.literal("1.0.0"),
  projectId: z.string(),
  projectName: z.string(),
  slug: z.string(),
  status: z.enum(["draft", "generating", "ready", "failed", "exported", "deployed_staging", "deployed_production"]),
  environment: z.enum(["local", "staging", "production"]),
  createdAt: z.string(),
  updatedAt: z.string(),
  input: experienceInputSchema,
  plan: experiencePlanSchema,
  generation: z.object({
    id: z.string(),
    source: z.enum(["preset", "ai"]),
    model: z.string(),
    durationMs: z.number(),
    warnings: z.array(z.string())
  }),
  deployment: z.object({
    stagingUrl: z.string(),
    productionUrl: z.string()
  }),
  qa: z.object({
    status: z.enum(["pending", "passed", "warning", "failed"]),
    checks: z.array(z.object({
      id: z.string(),
      label: z.string(),
      status: z.enum(["pending", "passed", "warning", "failed"])
    }))
  })
});

export const generationResponseSchema = z.object({
  manifest: projectManifestSchema
});

export type ExperienceInput = z.infer<typeof experienceInputSchema>;
export type BlueprintSection = z.infer<typeof blueprintSectionSchema>;
export type ExperiencePlan = z.infer<typeof experiencePlanSchema>;
export type GenerationRequest = z.infer<typeof generationRequestSchema>;
export type ProjectManifest = z.infer<typeof projectManifestSchema>;
export type GenerationResponse = z.infer<typeof generationResponseSchema>;
