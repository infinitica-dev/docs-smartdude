# Contributing to SmartDude Documentation

The current product requirements come from PRD v1.3, dated 21 December 2026. The website follows the source order. Each role index links to interactive flow pages with a text transcript and the original source image.

## Update the site

- Keep pages in `content/docs`, decision flow data in `content/flows` and source diagram images in `public/docs/prd/diagrams`.
- Set a title in MDX frontmatter and register new pages in the appropriate `meta.json`. Use a description when it adds context beyond the first paragraph.
- Update the source PRD before changing requirements. Follow its [change-control process](content/docs/prd/release/decisions-and-change-control.mdx) when a decision, recovery path or acceptance check changes. Use the [reference register](content/docs/prd/knowledge-base/references.mdx) to trace the change.
- Submit changes through a pull request targeting `main`. Run `pnpm build` and check the affected navigation links and diagrams before review.

The [v1.1.0 archive](archive/v1.1.0) is a snapshot for historical reference.
