# Infrastructure And Deployment

## Known Domains

| Environment | Domain |
|---|---|
| Staging | staging.bob.zuhaib.pro |
| Production | bob.zuhaib.pro |

## Deployment Goal

The product should have separate staging and production environments from the beginning.

Staging is for testing:

```text
staging.bob.zuhaib.pro
```

Production is for final release:

```text
bob.zuhaib.pro
```

## Recommended VPS Setup

Base services:

- Ubuntu LTS
- Docker
- Docker Compose
- Nginx reverse proxy
- SSL certificates
- PostgreSQL
- Redis
- app container
- worker container
- backup job
- monitoring agent

## Environment Separation

| Item | Staging | Production |
|---|---|---|
| Domain | staging.bob.zuhaib.pro | bob.zuhaib.pro |
| Database | bob_staging | bob_production |
| Redis | staging namespace | production namespace |
| Object storage | staging bucket/path | production bucket/path |
| Secrets | staging secrets | production secrets |
| Deploy trigger | develop or staging branch | main branch or release tag |

## CI/CD Flow

Suggested flow:

```text
feature branch
  -> pull request
  -> checks
  -> merge to develop
  -> deploy staging
  -> verify
  -> merge to main
  -> deploy production
```

## Server Services

Suggested Docker Compose services:

- web
- api
- worker
- postgres
- redis
- nginx
- backup

## SSL

Use SSL for both domains:

- staging.bob.zuhaib.pro
- bob.zuhaib.pro

Recommended:

- Let's Encrypt
- automatic renewal
- HTTPS redirect

## Backups

Minimum backup policy:

- daily database backup
- weekly full backup
- keep 7 daily backups
- keep 4 weekly backups
- test restore monthly

Backup targets:

- database
- uploaded assets
- generated project manifests
- deployment metadata

## Release Rules

- staging can deploy frequently
- production deploys only verified builds
- production deployments should be reversible
- each deploy must record git commit hash
- each production release should have a changelog entry

## DNS Checklist

Before deployment:

- staging A record points to VPS
- production A record points to VPS
- SSL works
- HTTP redirects to HTTPS
- environment variables are loaded
- database migrations run
- health endpoint returns OK

