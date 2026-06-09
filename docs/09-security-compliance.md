# Security And Compliance

## Security Goals

Bob will process user prompts, brand ideas, generated code, assets, and deployment data. Security should be planned from the start.

## Secret Management

Rules:

- never commit real secrets
- keep `.env.example` safe and complete
- use separate staging and production secrets
- rotate keys if exposed
- restrict VPS access
- restrict database access

Secrets may include:

- AI provider API keys
- database URLs
- Redis URLs
- storage credentials
- deployment tokens
- auth secrets
- analytics keys

## User Data

Potential stored data:

- email
- prompts
- generated project data
- uploaded assets
- generated code
- deployment history
- billing data if added later

Rules:

- store only what is needed
- make deletion possible
- log access to sensitive actions
- avoid storing unnecessary raw secrets

## Generated Code Safety

The generated code system needs boundaries:

- validate generated manifests
- avoid executing arbitrary AI code directly
- run generated preview in isolated context
- block dangerous file operations
- block secret exfiltration patterns
- restrict deployment actions

## Authentication

Early MVP can start with admin-only access if needed.

Production should include:

- secure sessions
- email verification if public
- passwordless login or OAuth
- role-based access control
- workspace permissions

## Authorization

Every project action must check:

- user is authenticated
- user belongs to workspace
- user has permission for project
- user can deploy to requested environment

## Audit Events

Log:

- login
- project created
- generation started
- generation failed
- project exported
- staging deployed
- production deployed
- secret changed
- user invited
- role changed

## Compliance Readiness

Not required on day one, but architecture should allow:

- GDPR-style delete/export requests
- data retention policies
- consent for analytics
- billing history
- audit logs

## Legal And Creative Safety

Rules:

- do not copy exact agency designs
- do not clone copyrighted websites
- references are only inspiration
- generated assets should have ownership metadata
- user should confirm rights for uploaded assets

