// Tool Layer
// Tool Registry:
// Register agent tools and provide standardized tool execution.

import { tool } from '@langchain/core/tools';
import { z } from 'zod';

import { calculateRoyalties } from './royaltyCalculator';
import { searchWeb } from './webSearchTool';
import { getEnabledPlugins } from '../plugins/pluginRegistry';

// Define the royalty calculator input schema.
const royaltyCalculatorSchema = z.object({
  grossRoyalties: z.number().finite().nonnegative(),
  commissionRate: z.number().min(0).max(100)
});

// Define the web search input schema.
const webSearchSchema = z.object({
  query: z.string().trim().min(1).max(400)
});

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
    schema: royaltyCalculatorSchema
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
    schema: webSearchSchema
  }
);

// Associate each plugin with its tool and execution adapter.
const registeredTools = [
  {
    pluginId: 'royaltyCalculator',
    tool: royaltyCalculatorTool,

    execute: async (args: unknown): Promise<string> => {
      const validatedArgs = royaltyCalculatorSchema.parse(args);

      return String(
        await royaltyCalculatorTool.invoke(validatedArgs)
      );
    }
  },
  {
    pluginId: 'tavily',
    tool: webSearchTool,

    execute: async (args: unknown): Promise<string> => {
      const validatedArgs = webSearchSchema.parse(args);

      return String(
        await webSearchTool.invoke(validatedArgs)
      );
    }
  }
];

// Identify enabled tool plugins.
const enabledPluginIds = new Set(
  getEnabledPlugins()
    .filter(plugin => plugin.category === 'tool')
    .map(plugin => plugin.id)
);

// Filter registered tools according to plugin configuration.
const enabledTools = registeredTools.filter(
  entry => enabledPluginIds.has(entry.pluginId)
);

// Expose only enabled tools to the AI agent.
export const availableTools = enabledTools.map(
  entry => entry.tool
);

// Execute an enabled tool through its standardized adapter.
export async function executeRegisteredTool(
  toolName: string,
  args: unknown
): Promise<string> {

  const entry = enabledTools.find(
    entry => entry.tool.name === toolName
  );

  if (!entry) {
    throw new Error('Tool is unavailable or disabled.');
  }

  return entry.execute(args);
}