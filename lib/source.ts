import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { docsContentRoute, docsImageRoute, docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { flowAsMarkdown, getFlowQaUrl, getPrdFlow } from './prd-flows';
import { wireframeAsMarkdown } from './prd-wireframes';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export function expandDocsMarkdown(markdown: string, { includeWireframes = true } = {}) {
  return markdown
    .replace(/<PrdFlow\s+id="([^"]+)"\s*\/>/g, (_, id: string) => {
      const flow = flowAsMarkdown(getPrdFlow(id));
      const references = `[Original PRD v1.3 diagram](/docs/prd/diagrams/${id}.png) · [Requirements and QA checks](${getFlowQaUrl(id)})`;
      const screen = id === 'C8' && includeWireframes
        ? `\n\n**Candidate wireframe**\n\n${wireframeAsMarkdown('identity-at-apply')}`
        : '';
      return `${flow}\n\n${references}${screen}`;
    })
    .replace(/<PrdWireframe\s+id="([^"]+)"\s*\/>/g, (_, id: string) =>
      includeWireframes ? wireframeAsMarkdown(id) : '',
    );
}

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const content = expandDocsMarkdown(await page.data.getText('processed'));
    return `# ${page.data.title} (${page.url})\n\n${content}`;
  },
});
