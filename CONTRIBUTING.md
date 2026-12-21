# Contributing to SmartDude Documentation

The current product requirements come from PRD v1.3, dated 21 December 2026. The website follows the source order. Each role index links to its flow pages, and each diagram links to the full-size image.

## Update the site

- Keep pages in `content/docs` and diagram images in `public/docs/prd/diagrams`.
- Set a title in MDX frontmatter and register new pages in the appropriate `meta.json`. Use a description when it adds context beyond the first paragraph.
- Update the source PRD before changing requirements. Follow its [change-control process](content/docs/prd/release/decisions-and-change-control.mdx) when a decision, diagram or acceptance check changes.
- Submit changes through a pull request targeting `main`. Run `pnpm build` and check the affected navigation links and diagrams before review.

The [v1.1.0 archive](archive/v1.1.0) is a snapshot for historical reference.
