# System Architecture

## Architecture Principle

Bob should use AI for decision-making and composition, but rely on controlled libraries for production quality.

The system should not depend on AI writing every line of code from scratch. That path will be unstable. Bob should generate structured JSON, then assemble reliable components, scenes, and motion presets.

## High-Level Flow

```text
User Prompt
  -> Brief Generator
  -> Experience Planner
  -> Design System Generator
  -> Scene Selector
  -> Motion Planner
  -> Component Assembler
  -> Code Generator
  -> Preview Builder
  -> QA And Performance Check
  -> Export Or Deploy
```

## Main Services

| Service | Responsibility |
|---|---|
| Web App | Product UI, dashboard, editor, preview |
| API Server | Project APIs, generation orchestration |
| AI Orchestrator | Calls models and validates structured outputs |
| Generator Engine | Converts JSON plans into code files |
| Preview Sandbox | Runs generated websites safely |
| Asset Service | Stores generated assets, images, GLB files |
| Deployment Service | Deploys to staging and production |
| QA Service | Runs lint, typecheck, screenshot, performance tests |
| Database | Stores users, projects, generations, settings |
| Queue Worker | Handles long-running generation jobs |

## Suggested Monorepo Layout

```text
bob/
  apps/
    web/
    api/
    worker/
  packages/
    ai/
    generator/
    presets/
    design-system/
    shared/
    qa/
  generated/
    projects/
  docs/
  infra/
  scripts/
```

## App Boundaries

| Package | Purpose |
|---|---|
| apps/web | UI, editor, dashboard, preview shell |
| apps/api | REST or RPC API, auth, project CRUD |
| apps/worker | background jobs for generation and QA |
| packages/ai | prompts, schemas, validators, model adapters |
| packages/generator | converts project JSON to frontend files |
| packages/presets | scene, layout, and motion presets |
| packages/design-system | shared UI components and tokens |
| packages/shared | shared types and utilities |
| packages/qa | preview validation, screenshot checks, reports |

## Generation Data Flow

1. User creates project.
2. API stores initial prompt.
3. API enqueues generation job.
4. Worker calls AI orchestrator.
5. AI returns strict JSON.
6. Validators check JSON.
7. Generator selects components and presets.
8. Code files are created in isolated project folder.
9. Preview build runs.
10. QA report is generated.
11. User sees preview and can edit settings.

## Preview Strategy

Generated websites should run in an isolated preview environment.

Early MVP:

- local preview route inside app
- generated React component rendered from JSON

Later:

- per-project sandbox builds
- containerized preview
- deploy preview URL
- screenshot-based validation

## Code Generation Strategy

Preferred pipeline:

```text
Prompt
  -> structured JSON
  -> validated schema
  -> preset selection
  -> parameterized files
  -> build check
```

Avoid:

```text
Prompt
  -> unbounded raw code
```

## Reliability Rules

- AI output must use strict schemas.
- Every generated project must have a versioned manifest.
- Presets must have typed parameters.
- Generated code must pass lint and typecheck.
- Preview must be validated before export.
- Failed generation must return useful errors.

