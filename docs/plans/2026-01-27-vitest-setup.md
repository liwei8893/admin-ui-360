# Vitest Setup Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan.

**Goal:** Add Vitest to the project as the unit testing runner with a minimal runnable script.

**Architecture:** Keep configuration minimal by relying on Vitest defaults and Vite integration. Add a single npm script to invoke Vitest; avoid test helpers or extra tooling for now.

**Tech Stack:** Vite, Vitest, TypeScript

### Task 1: Add Vitest dependency

**Files:**
- Modify: `package.json`

**Step 1: Record the current devDependencies**

Note: Ensure `vitest` is not already present in `package.json`.

**Step 2: Add Vitest as a devDependency**

Run: `pnpm add -D vitest`
Expected: `package.json` updates with `"vitest"` under `devDependencies`.

**Step 3: Commit dependency changes**

```bash
git add package.json pnpm-lock.yaml
git commit -m "chore: add vitest"
```

### Task 2: Add a minimal test script

**Files:**
- Modify: `package.json`

**Step 1: Add test script**

Add to scripts:
```json
"test": "vitest"
```

**Step 2: Verify Vitest is runnable**

Run: `pnpm vitest --version`
Expected: prints Vitest version and exits with code 0.

**Step 3: Commit script changes**

```bash
git add package.json
git commit -m "chore: add vitest test script"
```
