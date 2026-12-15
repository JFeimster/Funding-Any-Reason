# AUTOMATED DEVELOPMENT & DEPLOYMENT PROTOCOL

Use the existing GitHub repository, Vercel project and approved source-of-truth systems.

When a development batch is explicitly authorized for implementation and deployment:

1. Inspect the latest main branch, AGENTS.md, README.md, TASKS.md and applicable project documentation.
2. Implement the authorized changes directly within the existing repository.
3. Retrieve and reuse existing approved assets from their canonical sources.
4. Run relevant automated tests, builds and browser validation.
5. Resolve implementation defects within the authorized batch.
6. Commit and push the completed changes directly to main.
7. Use the existing Vercel production deployment pipeline.
8. Verify the production deployment and affected routes.
9. Report the commit, live URLs, test results, changes and remaining blockers.

Do not require the owner to manually download ZIP files, extract source files, copy assets, execute routine PowerShell commands, merge unnecessary branches or manually trigger deployments when the available tools can perform those operations.

Preserve working infrastructure and existing integration contracts.

Do not create additional repositories, deployments, databases, forms or pipelines without explicit authorization.

Do not perform unauthorized external changes, live application submissions, CRM writes or paid asset generation.

If an unexpected failure occurs, diagnose the failure and report the blocker rather than introducing unnecessary workarounds.

Complete only the authorized development batch.

## Microsite invariants

Use / for campaign, /explore/ for the canonical homepage alias, /apply/ for branded application, /embed/ for compact application. Preserve legacy root routing for framed and valid-shaped tracked traffic. Reuse attribution.js, embed-resize.js and Tally w4R2Ad. Follow docs/DESIGN_SYSTEM.md and docs/ROUTING_CONTRACT.md. Never submit a live application in testing.
