// Tool Layer
// Tool Registry:
// Register the tools available to the AI agent.

import { tool } from '@langchain/core/tools';
import { z } from 'zod';

import { calculateRoyalties } from './royaltyCalculator';
import { searchWeb } from './webSearchTool';

// Define the royalty calculation tool.
export const royaltyCalculatorTool = tool(
  async ({ grossRoyalties, commissionRate }) => {
    const result = calculateRoyalties(
      grossRoyalties,
      commissionRate
    );

    return JSON.stringify(result);
  },
  {
    name: 'calculate_royalties',
    description:
      'Calculate net royalties after applying a known commission rate. ' +
      'Use only commission rates supported by the knowledge base.',
    schema: z.object({
      grossRoyalties: z.number().finite().nonnegative(),
      commissionRate: z.number().min(0).max(100)
    })
  }
);

// Define the external web search tool.
export const webSearchTool = tool(
  async ({ query }) => {
    const results = await searchWeb(query);

    return JSON.stringify(results);
  },
  {
    name: 'search_web',
    description:
      'Search the web for current public information relevant to ' +
      'the customer question. Prioritize the internal knowledge base ' +
      'for company-specific information. Never search for confidential ' +
      'information or personal customer data.',
    schema: z.object({
      query: z.string().trim().min(1).max(400)
    })
  }
);

// Central registry of available agent tools.
export const availableTools = [
  royaltyCalculatorTool,
  webSearchTool
];