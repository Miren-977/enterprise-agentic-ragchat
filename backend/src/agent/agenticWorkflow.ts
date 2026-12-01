// Agent Layer
// Agentic Workflow:
// Coordinate hybrid retrieval using a LangGraph StateGraph.

import { Annotation, StateGraph, START, END } from '@langchain/langgraph';

import { selectRetrievalRoute } from './hybridRouter';
import type { RetrievalRoute } from './hybridRouter';

import { evaluateContext } from './contextEvaluator';
import type { ContextSufficiency } from './contextEvaluator';

import { performAgenticRetrieval } from './agenticRetrieval';

import { prepareRAGContext } from '../rag/ragService';
import type { RAGContext } from '../rag/ragService';

// Define the shared workflow state.
const WorkflowState = Annotation.Root({
  question: Annotation<string>(),
  route: Annotation<RetrievalRoute>(),
  ragContext: Annotation<RAGContext>(),
  sufficiency: Annotation<ContextSufficiency>(),
  fallbackUsed: Annotation<boolean>()
});

// Node 1: Select the retrieval strategy.
async function routerNode(state: typeof WorkflowState.State) {

  const route = await selectRetrievalRoute(state.question);

  return { route };
}

// Node 2: Execute standard retrieval.
async function standardRetrievalNode(
  state: typeof WorkflowState.State
) {

  const ragContext = await prepareRAGContext(state.question);

  return { ragContext };
}

// Node 3: Execute agentic retrieval.
async function agenticRetrievalNode(
  state: typeof WorkflowState.State
) {

  const sources = await performAgenticRetrieval(state.question);

  const ragContext = await prepareRAGContext(
    state.question,
    sources
  );

  return { ragContext };
}

// Node 4: Evaluate context sufficiency.
async function evaluatorNode(
  state: typeof WorkflowState.State
) {

  const sufficiency = await evaluateContext(state.ragContext);

  return { sufficiency };
}

// Node 5: Execute controlled agentic fallback.
async function fallbackNode(
  state: typeof WorkflowState.State
) {

  console.info('[Workflow] Activating agentic fallback.');

  const additionalSources =
    await performAgenticRetrieval(state.question);

  // Preserve previously retrieved sources.
  const mergedSources = new Map(
    state.ragContext.sources.map(result => [
      result.chunk.id,
      result
    ])
  );

  // Merge additional sources without duplicates.
  for (const result of additionalSources) {
    mergedSources.set(result.chunk.id, result);
  }

  const ragContext = await prepareRAGContext(
    state.question,
    [...mergedSources.values()]
  );

  return {
    ragContext,
    fallbackUsed: true
  };
}

// Define and compile the workflow graph.
const workflow = new StateGraph(WorkflowState)

  // Register workflow nodes.
  .addNode('router', routerNode)
  .addNode('standardRetrieval', standardRetrievalNode)
  .addNode('agenticRetrieval', agenticRetrievalNode)
  .addNode('evaluator', evaluatorNode)
  .addNode('fallback', fallbackNode)

  // Define the entry point.
  .addEdge(START, 'router')

  // Select the initial retrieval route.
  .addConditionalEdges(
    'router',
    state => state.route,
    {
      standard: 'standardRetrieval',
      agentic: 'agenticRetrieval'
    }
  )

  // Evaluate both retrieval paths.
  .addEdge('standardRetrieval', 'evaluator')
  .addEdge('agenticRetrieval', 'evaluator')

  // Decide whether additional retrieval is necessary.
  .addConditionalEdges(
    'evaluator',
    state =>
      state.sufficiency === 'insufficient' &&
      state.route === 'standard' &&
      !state.fallbackUsed
        ? 'retry'
        : 'finish',
    {
      retry: 'fallback',
      finish: END
    }
  )

  // Re-evaluate the context after fallback.
  .addEdge('fallback', 'evaluator')

  .compile();

// Execute the compiled agentic workflow.
export async function executeAgenticWorkflow(
  question: string
): Promise<RAGContext> {

  const result = await workflow.invoke({
    question,
    fallbackUsed: false
  });

  console.info(
    '[Workflow] Final sufficiency:',
    result.sufficiency
  );

  return result.ragContext;
}