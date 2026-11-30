
// Knowledge Layer
// Knowledge Service:
// Orchestrate the document ingestion pipeline.

import { loadDocuments } from './documentLoader';
import { parseDocument } from './metadataParser';
import { splitDocument } from './textSplitter';
import type { KnowledgeChunk } from './textSplitter';

// Define the ingestion result.
export interface KnowledgeBase {
  documentCount: number;
  chunkCount: number;
  chunks: KnowledgeChunk[];
}

// Execute the knowledge ingestion pipeline.
export async function ingestKnowledgeBase(): Promise<KnowledgeBase> {

  // Step 1: Load raw Markdown documents.
  const rawDocuments = await loadDocuments();

  // Step 2: Parse and validate document metadata.
  const parsedDocuments = rawDocuments.map(parseDocument);

  // Step 3: Validate unique document identifiers.
  const documentIds = new Set<string>();

  for (const document of parsedDocuments) {

    const id = document.metadata.document_id;

    if (documentIds.has(id)) {
      throw new Error(`Duplicate document ID: ${id}`);
    }

    documentIds.add(id);
  }

  // Step 4: Select active documents only.
  const activeDocuments = parsedDocuments.filter(
    (document) => document.metadata.status === 'active'
  );

  // Step 5: Split documents into knowledge chunks.
  const chunks = activeDocuments.flatMap(splitDocument);

  // Prevent an empty knowledge base.
  if (chunks.length === 0) {
    throw new Error('No active knowledge chunks available.');
  }

  // Step 6: Return the structured knowledge base.
  return {
    documentCount: activeDocuments.length,
    chunkCount: chunks.length,
    chunks
  };
}
