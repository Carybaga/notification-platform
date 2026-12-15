# Contributing Guide

## Branching Strategy

We follow GitHub Flow. Direct pushes to `main` are prohibited.

- Create a branch from `main` for every task.
- Branch naming: `feature/<issue-number>-<short-description>`
  - Examples: `feature/12-send-notification-form`, `feature/15-provider-strategy`
- Bugfix branches: `fix/<issue-number>-<short-description>`

## Pull Requests

1. Open a Pull Request (PR) against `main` when your work is ready.
2. Link the related Issue in the PR description using `Closes #<issue-number>`.
3. At least **1 approval** from another team member is required before merging.
4. All review conversations must be resolved before merge.
5. Squash or merge commit is allowed; force-push to `main` is forbidden.

## Code Review Rules

- Reviewer checks: correctness, tests, naming, no secrets in code.
- Author responds to every comment.
- No self-merging without approval.

## Commit Messages

Use Conventional Commits style:
- `feat: ...` — new feature
- `fix: ...` — bug fix
- `docs: ...` — documentation
- `chore: ...` — maintenance

## Team Roles

| Member | Role | Area |
|--------|------|------|
| A | Backend Core | API, DB, services |
| B | Workers & Providers | Queue, Strategy providers, retry/DLQ |
| C | Frontend & Infra | React UI, docker-compose, docs |

## Note on Branch Protection

GitHub branch protection rules (Rulesets) are not enforced on private repositories
on the free plan. Therefore, this team follows the rules above by convention
and verifies compliance via Pull Request reviews and commit history.