#!/usr/bin/env node

import { getSharedWorkflowContext } from '../../.agents/hooks/workflow-core.mjs';

function flattenTextParts(parts) {
  if (!Array.isArray(parts)) return '';
  return parts
    .filter((part) => part && part.type === 'text' && typeof part.text === 'string')
    .map((part) => part.text)
    .join('\n')
    .trim();
}

function mergeSystem(existing, addition) {
  if (!existing) return addition;
  if (!addition) return existing;
  if (existing.includes(addition)) return existing;
  return `${existing}\n\n${addition}`;
}

export const WorkflowContextPlugin = async ({ directory }) => {
  return {
    'experimental.chat.messages.transform': async (_input, output) => {
      const lastUserMessage = [...output.messages].reverse().find((entry) => entry?.info?.role === 'user');
      if (!lastUserMessage) return;

      const prompt = flattenTextParts(lastUserMessage.parts);
      if (!prompt) return;

      const additionalContext = getSharedWorkflowContext({
        cwd: directory,
        prompt,
      });

      if (!additionalContext) return;

      const currentSystem = typeof lastUserMessage.info.system === 'string' ? lastUserMessage.info.system : '';
      lastUserMessage.info.system = mergeSystem(currentSystem, additionalContext);
    },
  };
};
