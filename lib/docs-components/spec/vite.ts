/**
 * @jest-environment node
 */

import { storySource } from '../src/vite';

const transform = async (code: string, id: string): Promise<string | undefined> => (
  (await (storySource() as any).transform(code, id))?.code
);

const stories = `
import { Thing } from '../src/Thing';

export default { title: 'Thing', component: Thing };

export const Primary = {
  render: (props) => <Thing {...props} onClick={() => 'clicked'} />
};
`;

describe('storySource', () => {
  it('attaches the source of each story', async () => {
    const result = await transform(stories, '/spec/Thing.stories.tsx');

    expect(result).toContain('originalSource');
    expect(result).toContain(JSON.stringify("{\n  render: (props) => <Thing {...props} onClick={() => 'clicked'} />\n}"));
  });

  it('ignores other files', async () => expect(await transform(stories, '/src/Thing.tsx')).toBeUndefined());
});
