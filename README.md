# Smartdude Documentation

The [Smartdude product requirements](content/docs/index.mdx) are based on PRD v1.3, dated 21 December 2026. The supplied Markdown and its diagrams are the source of truth for the current site.

| Section | Site route |
| --- | --- |
| Knowledge base for Product, Engineering and QA | `/docs/prd/knowledge-base` |
| Business overview | `/docs/prd/overview` |
| Candidate journeys | `/docs/prd/candidate` |
| Company journeys | `/docs/prd/company` |
| Super admin journeys | `/docs/prd/super-admin` |
| Shared controls | `/docs/prd/shared-controls` |
| Research and acceptance | `/docs/prd/validation` |
| Release and delivery | `/docs/prd/release` |

The 29 PRD flow pages include interactive diagrams, a readable transcript and links to the original PNGs. The knowledge base indexes proposed screen wireframes, QA scenarios, decision records and supporting references.

## Ask the KB

Open `/docs/prd/knowledge-base/ask` to look up excerpts from the current docs. Results link to the source page or section. Search uses the deployed Markdown and flowchart transcripts.

Set `DOCS_KB_SESSION_SECRET` to a random value of at least 32 bytes and configure at least one team passkey using its existing `*_PASSWORD` environment variable. For example, `JOSHUA_PASSWORD` is the full-access role and `VISHALV_PASSWORD` is the Product Engineering role. Store these values in `.env.local` for development or in the deployment environment for preview and production. Sign in again with the configured passkey after setup. Ask the KB accepts only its server-issued session.

The [v1.1.0 archive](archive/v1.1.0) contains the previous site's documentation, source PDFs and mind map. See the [changelog](CHANGELOG.md) for the release history.

## Run locally

The site uses Next.js and Fumadocs.

```sh
pnpm install --frozen-lockfile
pnpm dev      # http://localhost:3002
pnpm build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the documentation workflow.
