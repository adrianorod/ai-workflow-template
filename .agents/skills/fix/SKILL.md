---
name: fix
description: >
  Fix QA bugs from Notion card.
  Usage: /fix [notion-card-url-or-id] [bug notes]
---

# Fix Skill

Test-first bug fixer. Same branch/PR.

## Workflow

- Run agents sequentially
- Card: URL/ID if provided, else first `Validation` with `QA Status = Reproved`
- Read plan, `PR`, recent comments. Input: command bug notes, else latest bug comment
- After push: set `QA Status = Pending`
- Use existing PR branch. No new branch/PR
- Read every file before editing
- Test-first: make each bug fail before production change
- Reuse nearby test patterns
- Version: bump `[arquivo de versão do seu projeto]` only if branch has no task bump; else preserve
- Deploy/runtime steps: add to Notion fix comment; do not write `docs/deploy/`

---

### Agent1 - Bug Fixer

**Goal:** write failing tests, fix bugs, confirm targeted tests.

**Instructions for Agent1:**

```
Fix bugs test-first.

Use selected card + bug input.

For each bug:
1. Write/update nearby failing test when viable.
2. Run only that test: `[seu comando de teste para arquivo específico]`.
3. Fix root cause with minimal change.
4. Re-run the targeted test until it passes.
5. If a test cannot be written viably, document why.

Return card URL/title, PR URL, branch, bugs fixed, test files, version bump status.
```

---

### Agent2 - Quality Gate and Card Documenter

**Goal:** commit/push PR, document fix.

**Instructions for Agent2:**

```
Post-fix quality review.

NOTION CARD: <card returned by Agent1>
PR: <PR returned by Agent1>
BRANCH: <branch returned by Agent1>

Commit:
- Stage only intended files.
- Use `[formato de commit do seu projeto, ex: fix(<scope>): <short bug title>]`.
- Do not open a new PR.
- Do not create a tag.

Add a Notion card comment with:
- Causa raiz
- Correção aplicada
- Arquivos alterados
- Testes executados
- Versão mantida ou atualizada
- Instruções de deploy, when required after merge

Extend/create "Checklist de Testes Manuais" for uncovered bug scenarios.

Return:
  - Quality gates: passed / failed
  - Bugs documented: <count>
  - New QA checklist items added: <count>
  - Deploy instructions: none | added as Notion card comment
  - PR updated: <url>
```

---

## Output

```
Correção concluída.
PR atualizado: <url>
Notion: <card title/url> -> Status: Validation, QA Status: Pending
Bugs corrigidos: <count>
Novos itens no checklist de QA: <count>
```