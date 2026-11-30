
// RAG Layer
// Vector Store:
// Build and reuse an in-memory index of document embeddings.

import { ingestKnowledgeBase } from '../knowledge/knowledgeService';
import type { KnowledgeChunk } from '../knowledge/textSplitter';
import { embedDocuments } from './embeddingService';

// Define the structure of an indexed knowledge chunk.
export interface IndexedChunk {
  chunk: KnowledgeChunk;
  embedding: number[];
}

// Cache the vector index within the serverless instance.
let indexPromise: Promise<IndexedChunk[]> | null = null;

// Build the vector index.
async function buildVectorStore(): Promise<IndexedChunk[]> {

  // Load the structured knowledge base.
  const knowledgeBase = await ingestKnowledgeBase();

  // Extract text from knowledge chunks.
  const texts = knowledgeBase.chunks.map(
    chunk => chunk.content
  );

  // Generate document embeddings.
  const embeddings = await embedDocuments(texts);

  // Validate the number of generated embeddings.
  if (embeddings.length !== knowledgeBase.chunks.length) {
    throw new Error('Embedding count mismatch.');
  }

  // Associate each chunk with its embedding.
  return knowledgeBase.chunks.map((chunk, index) => ({
    chunk,
    embedding: embeddings[index]
  }));
}

// Initialize or reuse the vector index.
export function getVectorStore(): Promise<IndexedChunk[]> {

  if (!indexPromise) {
    indexPromise = buildVectorStore().catch(error => {

      // Allow initialization to be retried after failure.
      indexPromise = null;
      throw error;
    });
  }

  return indexPromise;
}
