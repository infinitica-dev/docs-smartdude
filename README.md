# SmartDude Documentation

The [Smartdude product requirements](content/docs/index.mdx) are based on PRD v1.3, dated 21 December 2026. The supplied Markdown and its diagrams are the source of truth for the current site.

| Section | Site route |
| --- | --- |
| Business overview | `/docs/prd/overview` |
| Candidate journeys | `/docs/prd/candidate` |
| Company journeys | `/docs/prd/company` |
| Super admin journeys | `/docs/prd/super-admin` |
| Shared controls | `/docs/prd/shared-controls` |
| Research and acceptance | `/docs/prd/validation` |
| Release and delivery | `/docs/prd/release` |

The [v1.1.0 archive](archive/v1.1.0) contains the previous site's documentation, source PDFs and mind map. See the [changelog](CHANGELOG.md) for the release history.

## Run locally

The site uses Next.js and Fumadocs.

```sh
pnpm install --frozen-lockfile
pnpm dev      # http://localhost:3002
pnpm build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the documentation workflow.
