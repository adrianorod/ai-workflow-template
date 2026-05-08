#!/usr/bin/env node

import { getSharedWorkflowContext } from '../workflow-core.mjs';

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
  });
}

async function main() {
  const raw = await readStdin();
  if (!raw.trim()) return;

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return;
  }

  const additionalContext = getSharedWorkflowContext({
    cwd: payload.cwd,
    prompt: payload.prompt ?? payload.input ?? payload.user_message,
  });

  if (!additionalContext) return;
  process.stdout.write(JSON.stringify({ additionalContext }));
}

main().catch(() => {
  process.exit(0);
});
