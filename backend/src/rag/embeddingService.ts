
// RAG Layer
// Embedding Service:
// Convert documents and user queries into semantic vectors.

import { OpenAIEmbeddings } from '@langchain/openai';

// Define the embedding model.
const EMBEDDING_MODEL = 'text-embedding-3-small';

// Initialize the embedding provider when needed.
let embeddingProvider: OpenAIEmbeddings | null = null;

// Return a reusable embedding provider.
export function getEmbeddingProvider(): OpenAIEmbeddings {

  if (!embeddingProvider) {

    // Validate the server-side API configuration.
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not configured.');
    }

    // Initialize the OpenAI embedding model.
    embeddingProvider = new OpenAIEmbeddings({
      apiKey,
      model: EMBEDDING_MODEL
    });
  }

  return embeddingProvider;
}

// Generate embeddings for multiple document chunks.
export async function embedDocuments(
  texts: string[]
): Promise<number[][]> {

  return getEmbeddingProvider().embedDocuments(texts);
}

// Generate an embedding for a user query.
export async function embedQuery(
  query: string
): Promise<number[]> {

  return getEmbeddingProvider().embedQuery(query);
}
