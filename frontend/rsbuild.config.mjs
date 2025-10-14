import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import tailwindcssPlugin from '@tailwindcss/postcss';

export default defineConfig({
  plugins: [pluginReact()],
  resolve: {
    alias: {
      '@': './src',
    },
  },
  tools: {
    postcss: {
      postcssOptions: (context) => {
        return context.resourcePath.endsWith('.css')
          ? { plugins: [tailwindcssPlugin] }
          : {};
      },
    },
  },
});
