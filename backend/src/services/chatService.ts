// Application Layer
// Separation of Concerns (SoC):
// Business logic is independent of HTTP communication.

import { executeAgenticWorkflow } from '../agent/agenticWorkflow';
import { generateResponse } from '../llm/llmService';
import { extractCitations } from '../rag/citationService';
import type { SourceCitation } from '../rag/citationService';

// Define the structured application response.
export interface ChatResponse {
  message: string;
  citations: SourceCitation[];
}

// Process the incoming chat message.
export async function processChatMessage(
  message: string
): Promise<ChatResponse> {

  // Normalize and validate the incoming message.
  const normalizedMessage = message.trim();

  if (!normalizedMessage) {
    throw new Error('Chat message cannot be empty.');
  }

  // Execute hybrid retrieval and prepare the RAG context.
  const ragContext = await executeAgenticWorkflow(normalizedMessage);

  // Generate a grounded response using the LLM.
  const response = await generateResponse(ragContext);

  // Extract and validate internal and external source citations.
  const citations = extractCitations(
    response,
    ragContext.sources,
    ragContext.webSources
  );

  // Return the structured application response.
  return {
    message: response,
    citations
  };
}