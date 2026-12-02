// RAG Layer
// Citation Service:
// Resolve and validate internal and external source references.

import type { RetrievalResult } from './retrievalService';
import type { WebSearchResult } from '../tools/webSearchTool';

// Define the structure of a source citation.
export interface SourceCitation {
  reference: number;
  chunkId: string;
  documentId: string;
  title: string;
  section: string;
  source: string;
  sourceType: 'internal' | 'external';
  url?: string;
}

// Extract valid source references from the LLM response.
export function extractCitations(
  response: string,
  sources: RetrievalResult[],
  webSources: WebSearchResult[] = []
): SourceCitation[] {

  // Build internal source citations.
  const internalCitations: SourceCitation[] =
    sources.map((result, index) => {

      const { chunk } = result;

      return {
        reference: index + 1,
        chunkId: chunk.id,
        documentId: chunk.metadata.document_id,
        title: chunk.metadata.title,
        section: chunk.heading,
        source: chunk.source,
        sourceType: 'internal'
      };
    });

  // Build external source citations.
  const externalCitations: SourceCitation[] =
    webSources.map((result, index) => ({
      reference: sources.length + index + 1,
      chunkId: `web-${index + 1}`,
      documentId: 'WEB',
      title: result.title,
      section: 'Web Search',
      source: result.url,
      sourceType: 'external',
      url: result.url
    }));

  // Combine internal and external sources.
  const allSources = [
    ...internalCitations,
    ...externalCitations
  ];

  // Identify references such as [1], [2] or [3].
  const matches = response.matchAll(/\[(\d+)\]/g);

  // Prevent duplicate citations.
  const references = new Set<number>();

  for (const match of matches) {

    const reference = Number(match[1]);

    // Accept only references to available sources.
    if (
      Number.isInteger(reference) &&
      reference >= 1 &&
      reference <= allSources.length
    ) {
      references.add(reference);
    }
  }

  // Resolve references using available source metadata.
  return Array.from(references).map(
    reference => allSources[reference - 1]
  );
}