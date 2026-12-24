import { defineConfig } from 'vite';
import mdx from '@mdx-js/rollup'
import { storySource } from '@react-foundry/docs-components/vite';
import html from '@react-foundry/vite-html-react';
import { reactRouter } from '@react-router/dev/vite';
import reactDocgenTypescript from '@joshwooding/vite-plugin-react-docgen-typescript';

export default defineConfig({
  build: {
    minify: false // Needed to get proper JSX snippets (only useful for docs)
  },
  plugins: [
    reactDocgenTypescript({
      compilerOptions: {},
      include: [
        '../../components/*/src/**/*.ts*'
      ]
    }),
    html(),
    mdx(),
    reactRouter(),
    storySource()
  ],
  resolve: {
    alias: {
      '@storybook/addon-docs/blocks': '@react-foundry/docs-components'
    }
  },
  ssr: {
    noExternal: [
      /\.mdx$/,
      'react-is' // This can be removed if/when Formik is removed
    ]
  }
});
