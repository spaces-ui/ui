import { fileURLToPath } from 'node:url';

/**
 * Calls fn only when the file is run directly (as the main module),
 * so that the same module can be imported in workers without side effects.
 */
export async function runIfMain(
  importMetaUrl: string,
  fn: () => void | Promise<void>,
): Promise<void> {
  if (process.argv[1] && fileURLToPath(importMetaUrl) === process.argv[1]) {
    await fn();
  }
}
