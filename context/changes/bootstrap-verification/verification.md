---
bootstrapped_at: 2026-12-13T10:27:00+00:00
starter_id: next
starter_name: Next.js
project_name: warsztaty-glina
language_family: js
package_manager: npm
cwd_strategy: subdir-then-move
bootstrapper_confidence: verified
phase_3_status: ok
audit_command: npm audit --json
---

## Hand-off

Hand-off: `context/foundation/tech-stack.md` (frontmatter and `## Why this stack` there).

## Pre-scaffold verification

`npm view create-next-app time.modified`: 2026-12-12 (wersja 16.5.1), świeże (młodsze niż 6 miesięcy).

## Scaffold log

**Resolved invocation**: `npx create-next-app@latest bootstrap-scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`
**Strategy**: subdir-then-move (folder tymczasowy `bootstrap-scaffold` zamiast `.bootstrap-scaffold`: pierwsze wywołanie z nazwą z kropką odrzuciło CLI z kodem 2 z powodu zasad nazw npm, zanim cokolwiek powstało; drugie wywołanie z tą samą komendą i nazwą bez kropki zakończyło się kodem 0; dodano `--yes`, żeby CLI nie pytało)
**Exit code**: 0
**Files moved**: 12 pozycji z katalogu głównego (README.md, eslint.config.mjs, next-env.d.ts, next.config.ts, node_modules, package-lock.json, package.json, public, src, tsconfig.json oraz scalone `.gitignore` i `AGENTS.md`)
**Conflicts (.scaffold siblings)**: none; `AGENTS.md` startera scalono z `CLAUDE.md` aplikacji i usunięto (polecenie kroku), README.md startera zastąpiono opisem projektu
**.gitignore handling**: append-merged (po `# from next`; dopisane też `/.lokalne/`, `/test-results/`, `/playwright-report/`)
**Cleanup**: bootstrap-scaffold deleted

Po szkielecie (poza starterem): nazwa pakietu `warsztaty-glina`; dodane `@playwright/test` 1.65.0 (dokładna wersja) i `vitest`; `@types/node` podniesione z `^20` do `^22` (Vitest 5 wymaga `^22` albo `>=24`, a projekt działa na Node.js 22); `next.config.ts` z `agentRules: false` i `experimental.agentUpgrade: false`, żeby `next dev` nie odtwarzał AGENTS.md; skrypty `lokalnie`, `verify`, `typecheck`, `test`, `test:e2e`, `test:ci`; `scripts/lokalnie.mjs`, `scripts/zaleznosci.mjs`; `vitest.config.mts`, `playwright.config.ts` (dwa projekty: komputer 1280×800, telefon 390×844), testy `tests/unit/srodowisko.test.ts` i `tests/e2e/uklad.spec.ts`. better-sqlite3 nie jest dodany: dochodzi z kawałkiem o zapisach.

## Post-scaffold audit

**Tool**: npm audit --json
**Summary**: 0 CRITICAL, 0 HIGH, 0 MODERATE, 0 LOW; direct: none

## Hints recorded but not acted on

| Hint | Value |
| --- | --- |
| bootstrapper_confidence | verified |
| quality_override | false |
| path_taken | custom |
| self_check_answers | null |
| team_size | solo |
| deployment_target | fly |
| ci_provider | github-actions (nie dodano workflow: testy uruchamia autopilot) |
| ci_default_flow | auto-deploy-on-merge |
| has_auth | false |
| has_payments | false |
| has_realtime | false |
| has_ai | false |
| has_background_jobs | false |
