---
name: implement
description: >
  Implement feature from Notion workflow card.
  Usage: /implement [notion-card-url-or-id]
---

# Implement Skill

Implement Notion plan. Leave PR ready for QA.

## Workflow

- Run agents sequentially.
- Read Notion plan first, then only relevant docs
- Use `Branch`; create/switch there. Keep code/version changes on task branch
- Read files before editing. Reuse existing utils/hooks/components first
- [INSTRUÇÃO: Se aplicável, adicione instruções sobre Server Components, client components, etc.]
- [INSTRUÇÃO: Se aplicável, adicione instruções sobre analytics]
- For API/auth/cookies/user data/payments: auth first, validate boundaries, no sensitive data in logs/responses
- Deploy/runtime changes: add Notion comment
- After gates pass: bump `[arquivo de versão do seu projeto]`, commit, push, create the PR with `[seu comando de PR]`, set Notion `Status = Validation`, `QA Status = Pending`, `PR`, `Versão`

---

### Agent1 - Implementor

**Goal:** implement plan. No placeholders.

**Instructions for Agent1:**

```
Implement plan.

Follow the selected Notion plan exactly:
- Implement every file in "Contrato de Implementação".
- Use "Specs por Arquivo" for file-level behavior and API/type details.
- Review diff for missing changes and dead/legacy code to remove.

Return short summary + branch.
```

---

### Agent2 - Reviewer and PR Finalizer

**Goal:** review, fix gaps, finalize.

**Instructions for Agent2:**

```
Post-implementation review.

NOTION CARD: <card used by Agent1>
BRANCH: <branch returned by Agent1>

Review:
1. Cover the plan's "Testes" plus any missing risky scenario.
2. Critical path tests: [INSTRUÇÃO: Liste os cenários críticos do seu projeto, ex: checkout, payments, subscriptions, webhooks, guards, validations].
3. Verify the plan's edge cases against the actual code.
4. Check security boundaries and remove leaked sensitive data from client-facing
   APIs or front-end state.
5. Remove N+1 queries, heavy per-render client work, and unbounded lists.

Version bump:
- Increment PATCH by default.
- Use MINOR if the plan describes a new user-facing feature.
- MAJOR only for breaking changes, after user confirmation.

QA checklist:
- Add "Checklist de Testes Manuais" to the Notion card body.
- Use exact URL, action, and expected result.

Commit:
- Stage only intended files.
- Use `[formato de commit do seu projeto, ex: feat(<scope>): <short description>]`.

Return:
  - Version bumped to: vX.Y.Z
  - PR: <url>
  - Tests written: <count> new test cases
  - QA checklist items: <count>
  - Notion card: <title/url> -> Status: Validation, QA Status: Pending
  - Deploy instructions: none | added as Notion card comment
```

---

## Output

```
Implementação concluída.
Versão planejada: vX.Y.Z
PR: <url>
Notion: <card title/url> -> Status: Validation, QA Status: Pending
```