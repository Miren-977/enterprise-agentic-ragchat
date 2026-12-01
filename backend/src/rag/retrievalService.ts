
// RAG Layer
// Retrieval Service:
// Retrieve relevant knowledge chunks using semantic similarity.

import { embedQuery } from './embeddingService';
import { getVectorStore } from './vectorStore';
import type { KnowledgeChunk } from '../knowledge/textSplitter';

// Define the default number of retrieved chunks.
const DEFAULT_TOP_K = 5;

// Define the structure of a retrieval result.
export interface RetrievalResult {
  chunk: KnowledgeChunk;
  score: number;
}

// Calculate cosine similarity between two vectors.
function cosineSimilarity(
  vectorA: number[],
  vectorB: number[]
): number {

  // Validate vector dimensions.
  if (
    vectorA.length === 0 ||
    vectorA.length !== vectorB.length
  ) {
    throw new Error('Invalid embedding dimensions.');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    normA += vectorA[i] ** 2;
    normB += vectorB[i] ** 2;
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);

  // Prevent invalid similarity calculations.
  if (!Number.isFinite(denominator) || denominator === 0) {
    throw new Error('Invalid embedding vector.');
  }

  return dotProduct / denominator;
}

// Retrieve the most relevant knowledge chunks.
export async function retrieveRelevantChunks(
  query: string,
  topK: number = DEFAULT_TOP_K
): Promise<RetrievalResult[]> {

  // Validate the retrieval input.
  if (!query.trim()) {
    throw new Error('Retrieval query cannot be empty.');
  }

  if (!Number.isInteger(topK) || topK < 1) {
    throw new Error('Invalid retrieval limit.');
  }

  // Load or initialize the vector index.
  const vectorStore = await getVectorStore();

  // Convert the user query into an embedding.
  const queryEmbedding = await embedQuery(query.trim());

  // Calculate semantic similarity for each indexed chunk.
  const results: RetrievalResult[] = vectorStore.map(item => ({
    chunk: item.chunk,
    score: cosineSimilarity(
      queryEmbedding,
      item.embedding
    )
  }));

    // Rank results and select the most relevant chunks.
  //const rankedResults = results
    //.sort((a, b) => b.score - a.score)
    //.slice(0, topK);

    // Rank all chunks by semantic similarity.
const sortedResults = results.sort(
  (a, b) => b.score - a.score
);

// Temporary diagnostic: inspect the target chunk.
const targetIndex = sortedResults.findIndex(
  result => result.chunk.id === 'RRA-005-9'
);

console.info('[Retrieval Diagnostic]', {
  chunkId: 'RRA-005-9',
  found: targetIndex !== -1,
  rank: targetIndex !== -1 ? targetIndex + 1 : null,
  score: sortedResults[targetIndex]?.score ?? null
});

// Select the most relevant chunks.
const rankedResults = sortedResults.slice(0, topK);


  // Log retrieval diagnostics.
  console.info('[Retrieval] Indexed chunks:', vectorStore.length);
  console.info('[Retrieval] Top-K:', topK);

  rankedResults.forEach((result, index) => {
    console.info('[Retrieval]', {
      rank: index + 1,
      chunkId: result.chunk.id,
      documentId: result.chunk.metadata.document_id,
      section: result.chunk.heading,
      score: result.score
    });
  });

  return rankedResults;
}
