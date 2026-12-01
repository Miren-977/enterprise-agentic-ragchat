// Agent Layer
// Hybrid Router:
// Select the retrieval strategy based on question complexity.

import { classifyQuestion } from './questionClassifier';

// Define the available retrieval routes.
export type RetrievalRoute = 'standard' | 'agentic';

// Select the appropriate retrieval route.
export async function selectRetrievalRoute(
  question: string
): Promise<RetrievalRoute> {

  // Evaluate question complexity.
  const complexity = await classifyQuestion(question);

  // Select the retrieval strategy.
  const route: RetrievalRoute =
    complexity === 'simple'
      ? 'standard'
      : 'agentic';

  // Log the routing decision.
  console.info('[Router] Selected route:', route);

  return route;
}