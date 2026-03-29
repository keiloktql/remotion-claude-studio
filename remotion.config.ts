/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';
import path from "path";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig((currentConfig) => {
  const withTailwind = enableTailwind(currentConfig);
  const existing = withTailwind.resolve ?? {};
  const existingAlias = (existing as { alias?: Record<string, string> }).alias ?? {};
  return {
    ...withTailwind,
    resolve: {
      ...existing,
      alias: {
        ...existingAlias,
        "@": path.resolve(__dirname, "src"),
      },
    },
  };
});
