import type { Plugin } from 'vite';

import { enrichCsf, formatCsf, loadCsf } from 'storybook/internal/csf-tools';

const storiesRegex = /\.stories\.[jt]sx?$/;

/**
 * Attaches the source code of each story to its parameters, so that 'Canvas'
 * can show it when it is unable to regenerate it from the rendered elements.
 */
export const storySource = (): Plugin => ({
  name: 'story-source',
  enforce: 'pre', // We need the code as it was written

  async transform(code, id) {
    if (!storiesRegex.test(id)) return;

    const csf = loadCsf(code, {
      fileName: id,
      makeTitle: (title) => title || 'default'
    }).parse();

    await enrichCsf(csf, csf, { disableDescription: true });

    return formatCsf(csf, { sourceMaps: true, sourceFileName: id });
  }
});

export default storySource;
