# AI Generation Pipeline

## Core Idea

Bob should behave like a small AI production team. Each AI step produces structured output that the next step can validate and use.

## AI Agent Roles

| Agent | Responsibility |
|---|---|
| Creative Director | Turns prompt into concept, mood, story angle |
| UX Architect | Defines page journey and section flow |
| Visual Designer | Creates design tokens and layout direction |
| 3D Director | Chooses scene type, camera, material, lighting |
| Motion Director | Creates scroll, hover, reveal, and transition plan |
| Copywriter | Writes headlines, body copy, and CTA |
| Frontend Engineer | Selects components and parameters |
| Performance Reviewer | Checks asset and animation risk |
| QA Reviewer | Finds broken layout, missing fields, invalid output |

## Pipeline Steps

### Step 1: Prompt Normalization

Input:

```text
Mujhe Resn jesi luxury fashion landing page chahiye.
```

Output:

```json
{
  "brandName": "Untitled Fashion Brand",
  "industry": "luxury_fashion",
  "experienceType": "cinematic_landing_page",
  "tone": ["soft", "premium", "editorial"],
  "requestedFeatures": ["3d_hero", "scroll_storytelling"]
}
```

### Step 2: Creative Brief

Output fields:

- project name
- audience
- emotion
- positioning
- story idea
- visual mood
- experience promise
- success criteria

### Step 3: Experience Blueprint

Output fields:

- sections
- section purpose
- section copy intent
- visual beat
- interaction beat
- scroll behavior
- CTA intent

### Step 4: Design System

Output fields:

- color tokens
- typography tokens
- spacing scale
- layout rules
- component tone
- accessibility notes

### Step 5: Scene Plan

Output fields:

- scene preset
- object type
- camera path
- lighting style
- material style
- fallback behavior

### Step 6: Motion Timeline

Output fields:

- load animation
- scroll triggers
- camera transitions
- text reveals
- object transitions
- hover behavior
- reduced motion behavior

### Step 7: Component Assembly

Output fields:

- component list
- component parameters
- asset requirements
- responsive behavior
- fallback behavior

### Step 8: Code Generation

The code generator should assemble files from trusted templates and typed presets.

Generated files may include:

- app route
- page component
- section components
- R3F scene component
- design tokens
- motion timeline
- content JSON
- manifest JSON

### Step 9: QA Loop

The QA loop should check:

- schema validity
- missing content
- build errors
- mobile layout
- canvas not blank
- console errors
- performance budget
- accessibility basics

## Required Schemas

Schemas should exist for:

- project brief
- experience blueprint
- design system
- scene plan
- motion timeline
- generated project manifest
- QA report

## AI Safety Rules

- Do not copy exact designs from agencies or references.
- Use references as style direction only.
- Never allow generated scripts to execute outside the sandbox without validation.
- Avoid asking AI to generate secrets, keys, or deploy credentials.
- Store prompts and outputs for auditability.

