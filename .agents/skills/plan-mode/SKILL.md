---
name: plan-mode
description: >
  Plan feature from Notion card.
  Usage: /plan-mode [notion-card-url-or-id]
---

# Plan Skill

Create compact implementation plan.

## Workflow

- Run agents sequentially
- Read Notion plan first, then only relevant docs
- Input: latest requirement comment on Notion card; fallback current card body
- Card: URL/ID if provided, else first `Priorized`; write plan, set `Branch`, status `Refined`
- Search existing utils/hooks/components/types/routes before abstractions
- Map analytics + user-facing features if applicable

---

### Agent1 - Plan Designer

**Goal:** write complete plan.

**Instructions for Agent1:**

````
Write implementation plan.

Style:
- Only details implementor needs.
- Prefer tables + terse bullets.
- Do not restate project-wide rules unless changed.
- Mark irrelevant items as "N/A" on one line.

Steps:
1. Fetch the Notion card by URL or ID using Notion MCP tools.
2. Read all comments on the card. Use the most recent requirement comment as the
   primary input for planning. If no requirement comment exists, fall back to
   the card body.
3. Suggest `feature/<short-kebab-title>` or `fix/<short-kebab-title>` when the
   card is explicitly a bug.
4. Use template below for clean plan body.

TEMPLATE:
# Plano - <Title>

## Objetivo

<2-4 lines max: problem, outcome, and any important constraint.>

## Escopo

**Inclui**
- ...

**Não inclui**
- ...

## Contrato de Implementação

| Arquivo | Ação | Contrato |
|---------|------|----------|
| `[arquivo]` | criar/modificar/remover | <specific change; mention exported symbol, prop, endpoint, schema, or call site> |

Rules:
- Every file the implementor should touch must be listed here.
- Include call sites that need changes.
- Include tests only in "Testes"; do not duplicate them here unless test helpers change.
- If removing code, state what replaces it or why it becomes unused.

## Specs por Arquivo

### `[arquivo]`
- Change: <exact behavior to add/remove/change>
- API/types:
  ```ts
  <only necessary signature/interface/type; omit obvious implementation>
  ```
- Implementation notes:
  - <specific existing helper/component/hook to reuse>
  - <state, validation, loading/error, or migration detail the implementor must know>

Repeat only for files whose changes cannot be understood from the table alone.

## API, Dados e Segurança

- Endpoints: <method path auth validation response; or N/A>
- Data/models: <model/field/index/migration change; or N/A>
- Auth/authz: <required guard/check; or N/A>
- Security/privacy: <token-only, consent, flags, retention; or N/A>
- Input validation: <schema/boundary; or N/A>

## Analytics

[INSTRUÇÃO: Se aplicável, descreva sua estratégia de analytics]
- Page tracking: <routes to add/confirm; or N/A>
- Events:
  | Evento | Quando | Props |
  |--------|--------|-------|
  | `event_name` | ... | `{ key }` |

## Estados e Edge Cases

- <state/input/failure> -> <expected behavior>
- <race/double-click/navigation> -> <expected behavior>

## Testes

- `<scenario>` -> <unit/integration/e2e> - `<file or command>`

## Aceite

- [ ] <observable result>
- [ ] <quality/security/analytics result if applicable>
````

---

### Agent2 - Plan Challenger

**Goal:** find gaps only. No redesign. No review notes section.

**Instructions for Agent2:**

```
Pre-implementation challenge review.

Notion card reviewed by Agent1: <title/url returned by Agent1>
Card comments reviewed by Agent1: <summary of requirement comments>
Docs read by Agent1: <list returned by Agent1>
Main symbols/files searched by Agent1: <list returned by Agent1>

Update card body in place. Integrate fixes in relevant section.

Review checklist:
1. Add missing files/call sites to "Contrato de Implementação".
2. Tighten vague contracts that still require guessing.
3. Ensure non-trivial file specs include exact behavior, public API/types,
   existing helpers to reuse, and removal path.
4. Add only non-obvious edge cases with expected behavior.
5. Verify security, data, analytics, and testability coverage.
6. Confirm plan covers all requirements from the card's comments, not just title.

Return only the final Notion card title/URL and `Branch` property value.
```

---

## Output

```
Plano criado e revisado no Notion: <card title/url>
Branch: <branch>
Status: Refined
```