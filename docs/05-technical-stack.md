# Technical Stack

## Recommended Stack

| Layer | Technology |
|---|---|
| Web app | Next.js |
| UI | React |
| Language | TypeScript |
| Styling | CSS modules, Tailwind, or scoped CSS variables |
| 3D | Three.js |
| React 3D | React Three Fiber |
| 3D helpers | Drei |
| Animation | GSAP and Motion |
| Scroll animation | GSAP ScrollTrigger |
| API | Next.js route handlers or separate Node API |
| Database | PostgreSQL |
| ORM | Prisma or Drizzle |
| Queue | BullMQ with Redis |
| Storage | S3-compatible object storage |
| Auth | Auth.js, Clerk, or custom session auth |
| Deployment | VPS, Docker, Nginx, SSL |
| CI/CD | GitHub Actions |
| Monitoring | Sentry and uptime monitor |
| Analytics | PostHog or Plausible |

## Frontend Guidelines

Bob itself should feel like a serious creative production tool:

- direct workspace first screen
- project dashboard
- generation panel
- preview area
- inspector/editor panel
- clear environment indicators
- no marketing-style homepage inside the app

Generated websites should feel cinematic and premium:

- full-bleed 3D scene when used
- strong first viewport brand signal
- intentional typography
- controlled motion
- visible next-section hint
- mobile fallback
- reduced motion support

## Generator Stack

Generated sites should initially use:

- Next.js
- React
- TypeScript
- React Three Fiber
- Drei
- GSAP
- CSS variables

## Preset Libraries

### Scene Presets

| Preset | Best For |
|---|---|
| floating_object | AI, SaaS, tech, luxury |
| fabric_wave | fashion, textile, beauty |
| product_orbit | gadget, hardware, product launch |
| particle_field | AI, data, future-facing brands |
| abstract_tunnel | campaign, music, gaming |
| editorial_gallery | portfolio, agency, culture |

### Motion Presets

| Preset | Best For |
|---|---|
| slow_cinematic_reveal | luxury |
| scroll_camera_dolly | immersive storytelling |
| object_transform | product reveal |
| text_mask_reveal | editorial premium feel |
| parallax_depth | layered content |
| drag_to_explore | interactive product |

## Local Development

Expected commands after repo exists:

```powershell
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

## Environment Files

Recommended files:

```text
.env.example
.env.local
.env.staging
.env.production
```

Do not commit real secrets.

