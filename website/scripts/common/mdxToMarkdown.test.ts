// @vitest-environment node

import { describe, expect, it } from 'vitest';
import { parseMdxToMarkdown, stringifyMarkdown } from './mdxToMarkdown';

describe(parseMdxToMarkdown, () => {
  it('preserves fenced code from prop descriptions after the Markdown table', async () => {
    const example = ['```tsx', '<Box>', '  <Button onClick={() => a || b} />', '</Box>', '```'];
    const tree = await parseMdxToMarkdown('<PropsTable name="ModalPage" />', 'modal-page.mdx', {
      ModalPage: [
        {
          name: 'footer',
          type: { name: 'ReactNode' },
          description: ['Підвал модальної сторінки.', '', ...example].join('\n'),
        },
        {
          name: 'header',
          type: { name: 'ReactNode' },
          description: 'Шапка модальної сторінки.',
        },
      ],
    });
    const markdown = stringifyMarkdown(tree);

    expect(tree.children.map((node) => node.type)).toEqual(['table', 'paragraph', 'code']);
    expect(markdown).toContain('Підвал модальної сторінки.');
    expect(markdown).toContain('Шапка модальної сторінки.');
    expect(markdown).toContain(['**Приклади для `footer`**', '', ...example].join('\n'));
  });

  it('preserves package manager commands as separate shell snippets', async () => {
    const source = [
      '<Steps>',
      '',
      'Встановіть залежності:',
      '',
      '<PackageManagers',
      '  npm="npm install @spaces-ui/ui"',
      '  yarn="yarn add @spaces-ui/ui"',
      '  pnpm="pnpm add @spaces-ui/ui"',
      '/>',
      '',
      '</Steps>',
    ].join('\n');
    const markdown = stringifyMarkdown(await parseMdxToMarkdown(source, 'install.mdx'));

    expect(markdown).toBe(
      [
        'Встановіть залежності:',
        '',
        '```sh',
        'npm install @spaces-ui/ui',
        '```',
        '',
        '```sh',
        'yarn add @spaces-ui/ui',
        '```',
        '',
        '```sh',
        'pnpm add @spaces-ui/ui',
        '```',
        '',
      ].join('\n'),
    );
  });
});
