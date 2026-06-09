# Git Delivery Workflow

## Current Plan

1. Documentation is created first.
2. User creates or provides the git repo link.
3. Repo is cloned.
4. Implementation starts inside the cloned repo.
5. Changes are pushed to git regularly.
6. Staging deploys to staging.bob.zuhaib.pro.
7. Production deploys to bob.zuhaib.pro.

## Branch Strategy

Recommended branches:

| Branch | Purpose |
|---|---|
| main | production-ready code |
| develop | staging-ready code |
| feature/* | active feature work |
| fix/* | bug fixes |
| release/* | production release preparation |

## Commit Style

Use clear commits:

```text
docs: add product planning pack
feat: scaffold web app
feat: add generation pipeline schema
fix: repair preview layout on mobile
chore: configure staging deployment
```

## Pull Request Rules

Every PR should include:

- what changed
- why it changed
- screenshots for UI changes
- test results
- deployment notes if needed

## Push Frequency

Push after meaningful milestones:

- docs created
- app scaffolded
- core feature added
- staging deploy working
- production release ready

## Required Checks

Before merge:

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
```

For generated website preview:

```powershell
npm run qa:preview
```

## Release Flow

Staging:

```text
merge to develop -> deploy staging
```

Production:

```text
merge to main -> deploy production
```

## Repository Setup Checklist

After the repo link is provided:

- clone repo
- confirm branch
- add docs
- add README
- add .gitignore
- add .env.example
- scaffold app
- commit baseline
- push first commit

