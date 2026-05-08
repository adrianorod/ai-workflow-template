---
name: conclude
description: >
  Conclude approved Notion workflow card.
  Usage: /conclude [notion-card-url-or-id]
---

# Conclude Skill

Finalize approved PR.

## Workflow

- Card must be `Validation` + `QA Status = Approved`; stop otherwise
- Fetch `PR` using `[seu comando para ver PR, ex: gh]`; verify open, base `[sua branch principal]`, mergeable, required checks approved
- No local edits, bumps, commits, or moves
- Merge PR using `[seu comando de merge, ex: gh]`. Create/push annotated tag `vX.Y.Z` on merged `[sua branch principal]` commit
- After merge+tag: set Notion `Status = Done`, preserve/update `Versão`, add final PR/tag comment

---

### Agent - Concluder

**Goal:** merge PR, tag result, move card to `Done`.

**Instructions:**

```
Finalize approved plan.

Use selected card + PR.

Additional requirements:
- Stop if `PR` is empty.
- If `Versão` is empty, read the PR branch `[arquivo de versão]` version and use
  `vX.Y.Z`.
- If no version can be determined, stop.
- If tag `vX.Y.Z` already exists, stop and report the conflict unless it already
  points to the same merged commit.

Return:

  - PR merged: <url>
  - Tag: vX.Y.Z (created | already existed on same commit)
  - Notion card: <title/url> -> Done
```

---

## Output

```
Concluído.
PR mergeado: <url>
Tag: vX.Y.Z
Notion: <card title/url> -> Status: Done
```