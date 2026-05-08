// Doc routing example for AI agents
// This file shows how to implement prompt-based doc loading to save tokens

export const WORKSPACE = '[PATH_TO_YOUR_PROJECT]';

const DOC_ROUTES = [
  {
    file: 'docs/design-brand.md',
    when: 'UI, pages, layout, copy, brand, colors, mobile experience, pronouns.',
    pattern: /\b(ui|ux|page|pages|screen|screens|layout|design|brand|branding|color|colors|copy|text|hero|mobile|responsive|component|components|visual|style|styles|tela|pagina|página|layout|marca|cores|cor|texto|componente|componentes|responsivo|responsiva|mobile|visual)\b/i,
  },
  {
    file: 'docs/coding-standards.md',
    when: 'TypeScript, tests, refactors, validation, code quality, duplication rules.',
    pattern: /\b(code|coding|typescript|ts|test|tests|lint|type-check|refactor|bug|fix|implement|add|change|update|remove|create|duplication|dry|codigo|código|teste|testes|corrigir|implementar|alterar|adicionar|remover|criar|refatorar|duplicacao|duplicação)\b/i,
  },
  {
    file: 'docs/architecture.md',
    when: 'File placement, routes, shared utils/hooks/components, data flow, abstractions.',
    pattern: /\b(architecture|route|routes|api|component|components|hook|hooks|util|utils|lib|service|services|model|models|schema|schemas|placement|folder|folders|estrutura|arquitetura|rota|rotas|componente|componentes|servico|serviço|servicos|serviços|pasta|pastas|abstracao|abstração)\b/i,
  },
  {
    file: 'docs/security.md',
    when: 'API, auth, cookies, LGPD/privacy, user data, payments, cards, webhooks, logs.',
    pattern: /\b(security|secure|auth|login|session|cookie|cookies|lgpd|privacy|policy|user data|personal data|payment|payments|card|cards|pci|webhook|webhooks|log|logs|token|tokens|seguranca|segurança|autenticacao|autenticação|sessao|sessão|privacidade|pagamento|pagamentos|cartao|cartão|cartoes|cartões|dado|dados|usuario|usuário|usuarios|usuários)\b/i,
  },
  {
    file: 'docs/financial-areas.md',
    when: 'Prices, money calculations, subscriptions, plans, discounts, coupons, invoices.',
    pattern: /\b(financial|finance|money|price|prices|pricing|amount|total|subtotal|discount|coupon|subscription|plan|invoice|billing|checkout|refund|pagarme|pagar\.me|valor|preco|preço|precos|preços|dinheiro|total|subtotal|desconto|cupom|assinatura|plano|fatura|cobranca|cobrança|reembolso)\b/i,
  },
];

function normalizePrompt(prompt) {
  return typeof prompt === 'string' ? prompt.trim() : '';
}

function normalizeCwd(cwd) {
  return typeof cwd === 'string' ? cwd : '';
}

function promptForDocRouting(prompt) {
  return normalizePrompt(prompt)
    .replace(/^\/(plan-mode|implement|fix|conclude)\b/i, '')
    .replace(/https?:\/\/\S+/gi, '')
    .trim();
}

function docsForPrompt(prompt) {
  const normalizedPrompt = promptForDocRouting(prompt);
  if (!normalizedPrompt) return '';

  const matches = DOC_ROUTES.filter(({ pattern }) => pattern.test(normalizedPrompt));
  if (!matches.length) return '';

  return [
    'Relevant project docs:',
    '- Read only the docs below that affect the task before making design or implementation decisions.',
    ...matches.map(({ file, when }) => `- ${file}: ${when}`),
  ].join('\n');
}

export function getSharedWorkflowContext({ cwd, prompt }) {
  const normalizedCwd = normalizeCwd(cwd);
  if (normalizedCwd && normalizedCwd !== WORKSPACE) {
    return '';
  }

  return docsForPrompt(prompt);
}

// Usage example:
// const context = getSharedWorkflowContext({
//   cwd: '/path/to/project',
//   prompt: '/implement user login page'
// });
// → Returns only relevant docs (coding-standards.md, security.md)
// → Saves tokens by not loading unrelated docs
