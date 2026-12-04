// Plugin Layer
// Plugin Configuration:
// Control which system plugins are enabled.

// Central plugin activation settings.
export const pluginConfig: Record<string, boolean> = {
  royaltyCalculator: false,
  tavily: false
};

// Check whether a plugin is enabled.
export function isPluginEnabled(pluginId: string): boolean {
  return pluginConfig[pluginId] === true;
}