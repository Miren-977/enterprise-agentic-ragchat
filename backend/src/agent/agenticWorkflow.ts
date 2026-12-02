// Agent Layer
// Agentic Workflow:
// Coordinate hybrid retrieval and controlled tool calling
// using a LangGraph StateGraph.

import { Annotation, StateGraph, START, END } from '@langchain/langgraph';

import { selectRetrievalRoute } from './hybridRouter';
import type { RetrievalRoute } from './hybridRouter';

import { evaluateContext } from './contextEvaluator';
import type { ContextSufficiency } from './contextEvaluator';

import { performAgenticRetrieval } from './agenticRetrieval';

import { executeToolCalls } from './toolCallingService';
import type { ToolResult } from './toolCallingService';

import {
  prepareRAGContext,
  extractWebSources
} from '../rag/ragService';

import type { RAGContext } from '../rag/ragService';

// Define the shared workflow state.
const WorkflowState = Annotation.Root({
  question: Annotation<string>(),
  route: Annotation<RetrievalRoute>(),
  ragContext: Annotation<RAGContext>(),
  sufficiency: Annotation<ContextSufficiency>(),
  fallbackUsed: Annotation<boolean>(),
  toolResults: Annotation<ToolResult[]>()
});

// Node 1: Select the retrieval strategy.
async function routerNode(
  state: typeof WorkflowState.State
) {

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

// Node 6: Execute controlled tool calling.
async function toolCallingNode(
  state: typeof WorkflowState.State
) {

  const toolResults = await executeToolCalls(
    state.ragContext
  );

  console.info(
    '[Workflow] Executed tools:',
    toolResults.length
  );

  return { toolResults };
}

// Define and compile the workflow graph.
const workflow = new StateGraph(WorkflowState)

  // Register workflow nodes.
  .addNode('router', routerNode)
  .addNode('standardRetrieval', standardRetrievalNode)
  .addNode('agenticRetrieval', agenticRetrievalNode)
  .addNode('evaluator', evaluatorNode)
  .addNode('fallback', fallbackNode)
  .addNode('toolCalling', toolCallingNode)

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

  // Decide whether retrieval or tool execution is necessary.
  .addConditionalEdges(
    'evaluator',
    state => {

      if (
        state.sufficiency === 'insufficient' &&
        state.route === 'standard' &&
        !state.fallbackUsed
      ) {
        return 'retry';
      }

      // Enable tool selection for complex questions
      // or when internal knowledge is insufficient.
      if (
        state.route === 'agentic' ||
        state.sufficiency === 'insufficient'
      ) {
        return 'tools';
      }

      return 'finish';
    },
    {
      retry: 'fallback',
      tools: 'toolCalling',
      finish: END
    }
  )

  // Re-evaluate the context after fallback.
  .addEdge('fallback', 'evaluator')

  // Finish after controlled tool execution.
  .addEdge('toolCalling', END)

  .compile();

// Execute the compiled agentic workflow.
export async function executeAgenticWorkflow(
  question: string
): Promise<RAGContext> {

  const result = await workflow.invoke({
    question,
    fallbackUsed: false,
    toolResults: []
  });

  console.info(
    '[Workflow] Final sufficiency:',
    result.sufficiency
  );

  // Extract validated external sources.
  const webSources = extractWebSources(
    result.toolResults
  );

  console.info(
    '[Workflow] External sources:',
    webSources.length
  );

  // Return the complete RAG context.
  return {
    ...result.ragContext,
    toolResults: result.toolResults,
    webSources
  };
}