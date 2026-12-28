import { readFile } from 'node:fs/promises';

export function greet(name) {
  return `Hello, ${name}!`;
}

async function main() {
  console.log(greet('World'));

  const meta = new URL(import.meta.url);
  const content = await readFile(meta, 'utf8');
  const lineCount = content.split('\n').length;

  console.log(`This file has ${lineCount} lines.`);
}

main();
