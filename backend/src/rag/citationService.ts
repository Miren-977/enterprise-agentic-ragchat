
// RAG Layer
// Citation Service:
// Resolve and validate source references in generated responses.

import type { RetrievalResult } from './retrievalService';

// Define the structure of a source citation.
export interface SourceCitation {
  reference: number;
  chunkId: string;
  documentId: string;
  title: string;
  section: string;
  source: string;
}

// Extract valid source references from the LLM response.
export function extractCitations(
  response: string,
  sources: RetrievalResult[]
): SourceCitation[] {

  // Identify references such as [1], [2] or [3].
  const matches = response.matchAll(/\[(\d+)\]/g);

  // Prevent duplicate citations.
  const references = new Set<number>();

  for (const match of matches) {

    const reference = Number(match[1]);

    // Accept only references to retrieved sources.
    if (
      Number.isInteger(reference) &&
      reference >= 1 &&
      reference <= sources.length
    ) {
      references.add(reference);
    }
  }

  // Resolve references using trusted source metadata.
  return Array.from(references).map(reference => {

    const { chunk } = sources[reference - 1];

    return {
      reference,
      chunkId: chunk.id,
      documentId: chunk.metadata.document_id,
      title: chunk.metadata.title,
      section: chunk.heading,
      source: chunk.source
    };
  });
}
