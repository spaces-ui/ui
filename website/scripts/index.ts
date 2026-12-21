import * as fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';

/**
 * Runs the generator in a separate worker thread: real parallelism
 * without spawning new Node.js processes (cold start of a single process).
 * The worker output (stdout/stderr) is forwarded to the parent process.
 */
function runWorker(scriptUrl: URL): Promise<void> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(fileURLToPath(scriptUrl));
    worker.on('error', reject);
    worker.on('messageerror', reject);
    worker.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${fileURLToPath(scriptUrl)} exited with code ${code}`));
      }
    });
  });
}

// copy-mdx-to-public depends on generate-props (it reads .docgen/docgen.json),
// so they run sequentially in one chain.
// generate-llms-txt and generate-previews run in parallel with this chain.
async function main() {
  const propsChain = runWorker(new URL('./generate-props/generate-props.ts', import.meta.url)).then(
    () => runWorker(new URL('./copy-mdx-to-public.ts', import.meta.url)),
  );

  await Promise.all([
    propsChain,
    runWorker(new URL('./generate-llms-txt.ts', import.meta.url)),
    runWorker(new URL('./generate-previews.ts', import.meta.url)),
  ]);

  const previewIds: string[] = JSON.parse(
    fs.readFileSync(new URL('../generated/preview-ids.json', import.meta.url), 'utf8'),
  );
  const available = new Set(previewIds);
  const showcase: { groups: Array<{ items: Array<{ name: string; previewId: string }> }> } =
    JSON.parse(
      fs.readFileSync(new URL('../generated/showcase-data.json', import.meta.url), 'utf8'),
    );
  for (const { items } of showcase.groups) {
    for (const item of items) {
      if (!available.has(item.previewId)) {
        throw new Error(`Missing compiled Showcase preview: ${item.name} (${item.previewId})`);
      }
    }
  }
}

await main();
