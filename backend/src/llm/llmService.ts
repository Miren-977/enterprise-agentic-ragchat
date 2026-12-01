
// LLM Layer
// LLM Service:
// Generate responses using the configured language model.

import { ChatOpenAI } from '@langchain/openai';
import type { RAGContext } from '../rag/ragService';

// Define the language model configuration.
const LLM_MODEL = 'gpt-4o-mini';

// Cache the language model provider.
let llmProvider: ChatOpenAI | null = null;

// Initialize or reuse the language model provider.
export function getLLMProvider(): ChatOpenAI {

  if (!llmProvider) {

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not configured.');
    }

    llmProvider = new ChatOpenAI({
      apiKey,
      model: LLM_MODEL,
      temperature: 0,
      maxTokens: 600
    });
  }

  return llmProvider;
}

// Generate a response using the retrieved knowledge.
export async function generateResponse(
  ragContext: RAGContext
): Promise<string> {

  const model = getLLMProvider();

  // Send the system instructions and grounded context.
  const response = await model.invoke([
    {
      role: 'system',
      content: ragContext.systemPrompt
    },
    {
      role: 'user',
      content: [
        'Knowledge Base Context:',
        ragContext.context,
        '',
        'Customer Question:',
        ragContext.query
      ].join('\n')
    }
  ]);

  // Validate the generated response.
  if (
    typeof response.content !== 'string' ||
    !response.content.trim()
  ) {
    throw new Error('Invalid LLM response.');
  }

  return response.content.trim();
}
