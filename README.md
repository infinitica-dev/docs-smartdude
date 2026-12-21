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

Set `DOCS_SHARED_PASSWORD` to the shared passkey and `DOCS_KB_SESSION_SECRET` to a random value of at least 32 bytes. Store them in `.env.local` for local development or as project secrets on Vercel. The shared passkey grants full access to the docs and Ask the KB. Changing it requires readers to sign in again.

The [v1.1.0 archive](archive/v1.1.0) contains the previous site's documentation, source PDFs and mind map. See the [changelog](CHANGELOG.md) for the release history.

## Run locally

The site uses Next.js and Fumadocs.

```sh
pnpm install --frozen-lockfile
pnpm dev      # http://localhost:3002
pnpm build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the documentation workflow.
