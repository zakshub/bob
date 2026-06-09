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

export type ExperienceInput = z.infer<typeof experienceInputSchema>;
export type BlueprintSection = z.infer<typeof blueprintSectionSchema>;
export type ExperiencePlan = z.infer<typeof experiencePlanSchema>;

