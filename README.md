# AI Workflow Template

Template de workflow para desenvolvimento assistido por IA, com contexto estruturado, integração com Notion, comandos operacionais e documentação roteada por tipo de tarefa.

## Por Que Este Workflow Existe

Um prompt de duas linhas não faz a IA entregar código de qualidade e pronto para produção dentro de um projeto real.

Assim como uma pessoa nova no time precisa de onboarding para entender arquitetura, padrões, regras de negócio, fluxo de deploy, critérios de qualidade e forma correta de contribuir, a IA também precisa de contexto de qualidade. Sem esse contexto, ela tende a:

- criar soluções fora do padrão do projeto;
- duplicar código que já existe;
- ignorar regras de segurança, analytics, testes ou versionamento;
- implementar algo que parece funcionar isoladamente, mas não encaixa no produto;
- entregar código difícil de revisar, auditar e manter.

Este template estrutura um fluxo seguro, auditável e repetível para reduzir esses gaps. A ideia é transformar o uso de IA em um processo de engenharia inspirado no Kanban: a tarefa nasce no Notion, vira um plano revisado, é implementada em branch própria, passa por gates de qualidade, vai para PR, recebe correções de QA e só então é concluída.

## Como O Workflow Funciona

O fluxo principal segue a evolução natural de uma tarefa no Kanban:

1. `/plan-mode`

Lê o card do Notion, entende os requisitos, consulta apenas os documentos relevantes e escreve um plano de implementação objetivo.

Essa etapa usa dois agentes em sequência. O primeiro agente atua com viés de planejamento: transforma o card, comentários e contexto do projeto em um plano executável. O segundo agente atua com viés de revisão: desafia o plano, procura lacunas, valida escopo, edge cases, segurança, analytics e testes.

Esse padrão de dois agentes existe porque cada agente olha para o problema de um ângulo diferente. Um tende a avançar a solução; o outro tende a questionar, reduzir risco e refinar o resultado. Juntos, eles se complementam e aumentam a chance de produzir uma entrega mais consistente, auditável e pronta para produção.

2. `/implement`

Implementa o plano aprovado, executa validações, cria commit, push, PR e atualiza o card para validação.

Aqui o mesmo padrão de dois agentes se repete. O primeiro agente implementa a mudança seguindo o contrato do plano. O segundo revisa a implementação, confere aderência ao plano, procura gaps, valida testes, qualidade, segurança e documentação do card antes de finalizar o PR.

3. `/fix`

Corrige bugs apontados pelo QA no mesmo PR, preferencialmente começando por testes que reproduzem o problema (TDD).

Também usa dois agentes. O primeiro foca em reproduzir e corrigir o bug com a menor mudança viável. O segundo revisa a correção, confirma que o problema foi documentado, que os testes certos foram executados e que o card voltou para QA com contexto suficiente.

4. `/conclude`

Após aprovação do QA, valida o PR, faz merge, cria tag e marca o card como concluído.

Essa etapa é mais operacional e só deve acontecer quando o card já está aprovado. O objetivo é preservar rastreabilidade: PR mergeado, versão/tag criada e Notion atualizado para refletir o estado final.

Notion é a fonte de verdade para status, plano, QA, PR e versão. Git/GitHub são a fonte de verdade para código, histórico e revisão.

## Por Que Skills São Úteis

Skills melhoram o uso de IA porque substituem prompts improvisados por processos consistentes. Elas ajudam a IA a operar mais como um integrante do time e menos como um gerador genérico de código.

Principais ganhos:

- **Consistência**: a mesma tarefa segue sempre o mesmo fluxo.
- **Auditabilidade**: plano, PR, QA, versão e conclusão ficam registrados.
- **Menos retrabalho**: gaps de escopo, testes e segurança aparecem mais cedo.
- **Menos dependência de prompts longos**: o procedimento fica versionado em arquivos.
- **Melhor onboarding da IA**: a IA recebe instruções equivalentes às regras de contribuição do projeto.
- **Qualidade de produção**: o fluxo força revisão, validação e documentação operacional.

## Otimização De Tokens E Contexto

Um erro comum ao usar IA em projetos reais é carregar toda a documentação sempre. Isso aumenta custo, reduz foco e pode piorar a resposta, porque a IA passa a misturar contexto relevante com informações que não importam para aquela tarefa.

Este template usa documentação em camadas e roteamento por prompt. Em vez de carregar tudo, o workflow identifica palavras-chave da tarefa e injeta apenas os documentos relacionados.

Exemplo:

- uma tarefa de login deve carregar padrões de código, arquitetura e segurança;
- uma tarefa visual deve carregar design/brand e talvez arquitetura de componentes;
- uma tarefa de checkout deve carregar código, arquitetura, segurança e regras financeiras;
- uma tarefa puramente textual não precisa ler regras de banco, pagamentos ou autenticação.

O roteamento fica em `.agents/hooks/workflow-core.mjs`, na configuração `DOC_ROUTES`.

```javascript
const DOC_ROUTES = [
  {
    file: 'docs/design-brand.md',
    when: 'UI, pages, layout, copy, brand, colors, mobile experience.',
    pattern: /\b(ui|ux|page|layout|design|brand|mobile|component)\b/i,
  },
  {
    file: 'docs/security.md',
    when: 'API, auth, cookies, privacy, user data, payments, webhooks.',
    pattern: /\b(security|auth|login|cookie|privacy|payment|webhook)\b/i,
  },
];
```

Benefícios do roteamento:

- reduz consumo de tokens;
- diminui ruído no contexto;
- melhora precisão da resposta;
- torna a documentação mais sustentável;
- permite escalar o volume de docs sem obrigar a IA a ler tudo sempre.

O objetivo não é esconder contexto da IA. O objetivo é entregar o contexto certo, no momento certo.

## Camadas De Documentação

Os documentos em `docs/` devem ser curtos, objetivos e específicos do projeto.

- `docs/architecture.md`: estrutura de pastas, rotas, fluxo de dados, abstrações, onde criar arquivos.
- `docs/coding-standards.md`: padrões de TypeScript, testes, validação, qualidade, duplicação, nomenclatura.
- `docs/design-brand.md`: UI, marca, cores, tipografia, copy, comportamento mobile, componentes visuais.
- `docs/security.md`: autenticação, autorização, cookies, privacidade, dados sensíveis, logs, webhooks.
- `docs/financial-areas.md`: preços, cálculos monetários, assinaturas, descontos, invoices, checkout.

Adapte, remova ou crie novos documentos conforme o domínio do seu projeto. Um SaaS financeiro, um e-commerce, uma plataforma interna e um app mobile não precisam da mesma taxonomia de docs.

## Estrutura De Arquivos

```text
ai-workflow-template/
├── README.md
├── AGENTS.md
├── CLAUDE.md
├── opencode.json
├── docs/
│   ├── architecture.md
│   ├── coding-standards.md
│   ├── design-brand.md
│   ├── security.md
│   └── financial-areas.md
├── .opencode/
│   ├── commands/
│   │   ├── conclude.md
│   │   ├── fix.md
│   │   ├── implement.md
│   │   └── plan-mode.md
│   └── plugins/
│       └── workflow-context.mjs
├── .agents/
│   ├── hooks/
│   │   ├── adapters/
│   │   └── workflow-core.mjs
│   └── skills/
│       ├── conclude/
│       ├── fix/
│       ├── implement/
│       └── plan-mode/
├── .claude/
│   └── settings.json
├── .codex/
│   ├── config.toml
│   └── hooks.json
└── .github/
    └── hooks/
        └── workflow-context.json
```

## Checklist De Adoção

Antes de usar este template em outro projeto, personalize os arquivos abaixo. Usar o template sem essa etapa reduz muito o valor do workflow, porque a IA continuará sem conhecer as regras reais do seu projeto.

- [ ] Atualizar `AGENTS.md` com stack, comandos e regras do projeto.
- [ ] Preencher `docs/architecture.md`.
- [ ] Preencher `docs/coding-standards.md`.
- [ ] Preencher `docs/design-brand.md`.
- [ ] Preencher `docs/security.md`.
- [ ] Remover ou adaptar `docs/financial-areas.md` se não fizer sentido.
- [ ] Configurar `WORKSPACE` em `.agents/hooks/workflow-core.mjs`.
- [ ] Ajustar palavras-chave de `DOC_ROUTES`.
- [ ] Configurar Notion MCP e propriedades do board.
- [ ] Adaptar status do workflow ao processo do time.
- [ ] Confirmar comandos de quality gate.
- [ ] Testar `/plan-mode` com um card real antes de usar `/implement`.
