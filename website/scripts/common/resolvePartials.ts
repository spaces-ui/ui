import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * Finds every `import Foo from './path.mdx'` in body, reads the file content
 * and inserts it in place of `<Foo />`. Works recursively: partials themselves
 * can import other partials.
 *
 * @param body - MDX file body
 * @param filePath - absolute path to the source MDX file (needed to resolve relative imports)
 * @returns body with expanded partials
 */
export async function resolvePartials(
  body: string,
  filePath: string,
  transformPartial: (content: string, filePath: string) => string | Promise<string> = (content) =>
    content,
): Promise<string> {
  const dir = path.dirname(filePath);

  // import Foo from './something.mdx'  (with quotes or without a semicolon)
  const importRegex = /^import\s+(\w+)\s+from\s+['"]([^'"]+\.mdx)['"]\s*;?\s*$/gm;

  const partials = new Map<string, string>();
  const importLinesToRemove = new Set<string>();

  let match: RegExpExecArray | null;
  while ((match = importRegex.exec(body)) !== null) {
    const [fullImportLine, componentName, importRelPath] = match;
    const fullPath = path.resolve(dir, importRelPath);

    if (!fs.existsSync(fullPath)) {
      continue;
    }

    const partialRaw = fs.readFileSync(fullPath, 'utf8');
    const partialResolved = await resolvePartials(partialRaw, fullPath, transformPartial);
    partials.set(componentName, (await transformPartial(partialResolved, fullPath)).trim());
    importLinesToRemove.add(fullImportLine);
  }

  if (partials.size === 0) {
    return body;
  }

  let result = body;

  for (const importLine of importLinesToRemove) {
    result = result.replace(importLine, '');
  }

  for (const [componentName, content] of partials) {
    const tagRegex = new RegExp(`<${componentName}\\s*/>`, 'g');
    result = result.replace(tagRegex, content);
  }

  result = result.replace(/\n{3,}/g, '\n\n');

  return result;
}
