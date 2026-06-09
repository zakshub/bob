# QA, Performance, And Observability

## QA Philosophy

Bob has two products to test:

1. The Bob app itself.
2. The websites Bob generates.

Both need validation.

## App QA

Required checks:

- lint
- typecheck
- unit tests
- integration tests
- build check
- auth checks
- API validation
- database migration check

## Generated Website QA

Every generated site should be checked for:

- build success
- no missing assets
- no blank 3D canvas
- no console errors
- responsive layout
- reduced motion mode
- accessible contrast basics
- mobile fallback
- performance budget

## Browser Testing

Important viewports:

| Viewport | Size |
|---|---|
| Mobile | 390 x 844 |
| Tablet | 768 x 1024 |
| Desktop | 1440 x 900 |
| Wide | 1920 x 1080 |

## Performance Budgets

Initial budgets:

| Metric | Target |
|---|---|
| First load JS | Keep controlled |
| 3D asset size | Compress aggressively |
| Images | Optimized formats |
| Mobile FPS | Stable enough for smooth interaction |
| Lighthouse performance | Track and improve |
| Console errors | Zero critical errors |

## 3D Performance Rules

- lazy load 3D scenes
- provide mobile fallback
- use compressed GLB when possible
- reduce texture sizes
- avoid heavy shaders on mobile
- use reduced motion mode
- avoid blocking first content render

## Observability

Track:

- generation success rate
- generation failure reasons
- average generation time
- preview build time
- deployment success rate
- frontend errors
- API errors
- worker queue time
- AI token cost
- asset storage growth

## Monitoring Tools

Recommended:

- Sentry for errors
- uptime monitor for domains
- server metrics
- structured logs
- deployment logs
- database backup logs

## QA Report Schema

```json
{
  "status": "passed",
  "build": {
    "passed": true,
    "errors": []
  },
  "responsive": {
    "mobile": "passed",
    "desktop": "passed"
  },
  "webgl": {
    "canvasRendered": true,
    "fallbackAvailable": true
  },
  "performance": {
    "warnings": []
  },
  "accessibility": {
    "warnings": []
  }
}
```

