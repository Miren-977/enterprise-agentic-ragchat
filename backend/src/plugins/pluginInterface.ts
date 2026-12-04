// Plugin Layer
// Plugin Interface:
// Define the common contract for all system plugins.

// Supported plugin categories.
export type PluginCategory =
  | 'tool'
  | 'llm'
  | 'messaging'
  | 'speech';

// Common metadata required by every plugin.
export interface Plugin {
  id: string;
  name: string;
  description: string;
  version: string;
  category: PluginCategory;
}