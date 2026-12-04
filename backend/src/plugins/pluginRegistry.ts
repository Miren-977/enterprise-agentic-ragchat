// Plugin Layer
// Plugin Registry:
// Register system plugins and expose their activation status.

import type { Plugin } from './pluginInterface';
import { isPluginEnabled } from './pluginConfig';

// Central registry of installed plugins.
export const registeredPlugins: Plugin[] = [
  {
    id: 'royaltyCalculator',
    name: 'Royalty Calculator',
    description: 'Calculate royalty commissions and net payments.',
    version: '1.0.0',
    category: 'tool'
  },
  {
    id: 'tavily',
    name: 'Tavily Web Search',
    description: 'Retrieve current public information from the web.',
    version: '1.0.0',
    category: 'tool'
  }
];

// Return all enabled plugins.
export function getEnabledPlugins(): Plugin[] {
  return registeredPlugins.filter(
    plugin => isPluginEnabled(plugin.id)
  );
}

// Return a specific plugin by its identifier.
export function getPluginById(pluginId: string): Plugin | undefined {
  return registeredPlugins.find(
    plugin => plugin.id === pluginId
  );
}