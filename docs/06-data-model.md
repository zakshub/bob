# Data Model

## Core Entities

| Entity | Purpose |
|---|---|
| User | Account owner |
| Workspace | Team or personal workspace |
| Project | A generated website project |
| Generation | One AI generation attempt |
| Brief | Creative direction |
| ExperienceBlueprint | Page journey and sections |
| DesignSystem | Tokens and style rules |
| ScenePlan | 3D scene configuration |
| MotionTimeline | Animation and scroll behavior |
| Asset | Images, GLB files, textures, audio |
| Deployment | Staging or production deploy |
| QAReport | Validation and performance output |

## Project Manifest

Every generated project should have a manifest:

```json
{
  "schemaVersion": "1.0.0",
  "projectId": "project_123",
  "projectName": "AI Fashion Launch",
  "category": "luxury_fashion",
  "status": "draft",
  "brief": {},
  "experienceBlueprint": {},
  "designSystem": {},
  "scenePlan": {},
  "motionTimeline": {},
  "components": [],
  "assets": [],
  "codeFiles": [],
  "qaReport": {},
  "deployment": {}
}
```

## Suggested Database Tables

| Table | Notes |
|---|---|
| users | profile, email, role |
| workspaces | owner, billing plan, settings |
| workspace_members | membership and permissions |
| projects | core project metadata |
| generations | prompt, status, model, cost metadata |
| project_versions | versioned manifest snapshots |
| assets | storage path, type, size, owner |
| deployments | environment, domain, status, commit |
| qa_reports | test status, issues, metrics |
| audit_events | security and user action logs |

## Project Statuses

```text
draft
generating
ready
failed
exported
deployed_staging
deployed_production
archived
```

## Generation Statuses

```text
queued
running
needs_retry
failed
completed
cancelled
```

## Versioning Rules

- Every generation creates a new version.
- User edits create a new version.
- Deployments point to a specific project version.
- Production should never deploy an unverified version.

## Permissions

Suggested roles:

| Role | Permission |
|---|---|
| owner | full access |
| admin | manage projects and users |
| editor | create and edit projects |
| viewer | view only |

