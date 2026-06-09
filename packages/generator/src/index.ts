import { categoryPresets, defaultPalette, motionPresets, scenePresets } from "@bob/presets";
import { experienceInputSchema, experiencePlanSchema, type ExperienceInput, type ExperiencePlan } from "@bob/shared";

function getRecordValue<T extends Record<string, unknown>, K extends keyof T>(
  record: T,
  key: string,
  fallback: K
): T[keyof T] {
  return record[key as keyof T] ?? record[fallback];
}

export function buildExperiencePlan(rawInput: ExperienceInput): ExperiencePlan {
  const input = experienceInputSchema.parse(rawInput);
  const category = getRecordValue(categoryPresets, input.industry, "luxury_fashion");
  const scene = getRecordValue(scenePresets, input.sceneStyle, "floating_object");
  const motion = getRecordValue(motionPresets, input.motionStyle, "slow_cinematic_reveal");

  const plan = {
    schemaVersion: "1.0.0",
    brief: {
      brandName: input.brandName,
      industry: category.label,
      headline: `${input.brandName}: ${category.headline}`,
      promise: input.description,
      audience: category.audience,
      emotion: category.emotion,
      positioning: category.positioning,
      storyAngle: category.storyAngle
    },
    blueprint: {
      sections: [
        {
          id: "hero",
          title: "Hero",
          purpose: "Put the brand and cinematic object in the first viewport.",
          visual: scene.object,
          interaction: motion.load
        },
        {
          id: "story",
          title: "Story",
          purpose: "Turn the prompt into a simple sequence of visual beats.",
          visual: "large editorial copy with layered depth",
          interaction: motion.scroll
        },
        {
          id: "reveal",
          title: "Reveal",
          purpose: "Give the visitor one clear interactive moment.",
          visual: scene.camera,
          interaction: motion.hover
        },
        {
          id: "proof",
          title: "Proof",
          purpose: "Show product, craft, or capability without breaking the atmosphere.",
          visual: scene.lighting,
          interaction: "pin, compare, or inspect"
        },
        {
          id: "cta",
          title: "CTA",
          purpose: "Close with a focused next action.",
          visual: "condensed brand lockup and export-ready CTA",
          interaction: "direct transition into contact or checkout intent"
        }
      ]
    },
    designSystem: {
      typography: {
        display: "Georgia",
        ui: "Trebuchet MS"
      },
      palette: defaultPalette,
      spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96]
    },
    scenePlan: {
      preset: input.sceneStyle,
      object: scene.object,
      camera: scene.camera,
      lighting: scene.lighting,
      fallback: scene.fallback
    },
    motionTimeline: {
      preset: input.motionStyle,
      load: motion.load,
      scroll: motion.scroll,
      hover: motion.hover,
      reducedMotion: motion.reducedMotion
    },
    qa: {
      performanceBudget: "MVP",
      mobileFallback: true,
      checks: ["schema", "responsive", "canvas", "reduced-motion", "export"]
    }
  };

  return experiencePlanSchema.parse(plan);
}

