import { categoryPresets, defaultPalette, motionPresets, scenePresets } from "@bob/presets";
import {
  experienceInputSchema,
  experiencePlanSchema,
  projectManifestSchema,
  type ExperienceInput,
  type ExperiencePlan,
  type ProjectManifest
} from "@bob/shared";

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

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "untitled-project";
}

function createId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function buildProjectManifest(rawInput: ExperienceInput, startedAt = Date.now()): ProjectManifest {
  const input = experienceInputSchema.parse(rawInput);
  const plan = buildExperiencePlan(input);
  const now = new Date().toISOString();
  const slug = slugify(input.brandName);

  const manifest = {
    schemaVersion: "1.0.0",
    projectId: createId("project"),
    projectName: input.brandName,
    slug,
    status: "ready",
    environment: "staging",
    createdAt: now,
    updatedAt: now,
    input,
    plan,
    generation: {
      id: createId("generation"),
      source: "preset",
      model: "bob-preset-engine-v1",
      durationMs: Math.max(0, Date.now() - startedAt),
      warnings: [
        "AI provider is not connected yet; this manifest is generated from Bob's controlled preset engine."
      ]
    },
    deployment: {
      stagingUrl: "https://staging.bob.zuhaib.pro",
      productionUrl: "https://bob.zuhaib.pro"
    },
    qa: {
      status: "pending",
      checks: [
        { id: "schema", label: "Schema validated", status: "passed" },
        { id: "preview", label: "Preview render", status: "pending" },
        { id: "mobile", label: "Mobile fallback", status: "pending" },
        { id: "export", label: "Code export", status: "pending" }
      ]
    }
  };

  return projectManifestSchema.parse(manifest);
}
