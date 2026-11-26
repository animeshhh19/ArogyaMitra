# Codebase Concerns & Technical Debt

Audit of architecture risks, technical debt, security considerations, and potential pitfalls in **ArogyaMitra**.

---

## 1. High Priority Concerns

### 1. Backend Fallback Catch-All Route Overshadows 404s
- **Location**: `apps/backend/src/app.js` (Lines 56-58)
- **Code**:
  ```javascript
  app.use(function (req, res) {
    res.send({ test: "hello world!" });
  });
  ```
- **Risk**: Any request to an unregistered endpoint outside `/v1` returns HTTP 200 with `{ test: "hello world!" }` instead of hitting the 404 handler immediately following it. This masks missing endpoints and violates standard REST semantics.
- **Recommended Remediation**: Remove lines 56-58 and let all unmatched requests proceed directly to the `ApiError(httpStatus.NOT_FOUND, "Not found")` middleware.

### 2. Zero Automated Test Coverage
- **Status**: No unit, integration, or E2E tests exist across the monorepo.
- **Risk**: Refactoring or updating dependencies (such as React 19 / Next.js updates or Mongoose changes) carries high regression risk. Regressions in critical paths (Stripe payment fulfillment, consultation room state transitions, AI message accounting) cannot be detected automatically before deployment.
- **Recommended Remediation**: Introduce Vitest for unit tests in backend/services and Playwright for critical end-to-end flows (user sign-in, booking wizard, video room connection).

### 3. React Version Mismatch Between package.json and Next.js Bundler
- **Location**: `apps/frontend/package.json` vs Next.js 16 runtime.
- **Detail**: `package.json` specifies `"react": "^18.3.1"` and `"react-dom": "^18.2.0"`, but Next.js 16 App Router bundles and executes against its internal React 19 runtime.
- **Risk**: Installing third-party libraries that rely strictly on React 18 peer dependencies may cause runtime discrepancies or hydration bugs. As noted in `AGENTS.md`, developers must pick React-19 compatible libraries.
- **Recommended Remediation**: Upgrade `package.json` to explicitly reference React 19 once compatible with all UI dependencies (`@react-three/fiber`, etc.).

---

## 2. Moderate Priority Concerns

### 1. Dual MongoDB Operating Modes & Atlas Vector Search Dependency
- **Detail**: The project provides an embedded local MongoDB instance via `scripts/start-db.js` using `mongodb-memory-server` for rapid offline development.
- **Risk**: While standard collections (users, doctors, consultations) work seamlessly in local memory, the AI Assistant's `search_medical_history` tool requires an Atlas Vector Search index (`medical_embedding_index`) with 3072 dimensions. When developers run against local embedded MongoDB, the vector search pipeline fails or must be bypassed.
- **Recommended Remediation**: Add a graceful fallback in `apps/backend/src/services/medicalEmbedding.service.js` that logs a clear warning and returns an empty list or keyword search fallback when running against non-Atlas MongoDB instances.

### 2. ESLint Configuration Split (ESLint 9 Flat Config vs ESLint 8 Legacy)
- **Detail**:
  - `apps/backend` uses ESLint 9 Flat Config (`eslint.config.mjs`).
  - `apps/frontend` uses ESLint 8 (`eslint-config-react-app`).
  - Root `devDependencies` installs ESLint 9 (`"eslint": "9.16.0"`).
- **Risk**: Running `pnpm lint` at root coordinates two conflicting major versions of ESLint, which can lead to hoisting conflicts or broken lint runs depending on node/pnpm resolution.
- **Recommended Remediation**: Migrate `apps/frontend` to an ESLint 9 flat config compatible with Next.js 16.

### 3. Gemini API Key Split Between Frontend and Backend
- **Detail**: `GEMINI_API_KEY` is required in both `apps/frontend/.env` (for chat streaming and suggestions in Next.js route handlers) and `apps/backend/.env` (for embedding generation with LangChain).
- **Risk**: If the key is updated or rotated in one environment but not the other, the application enters a split-brain state where chat functions but medical records cannot be embedded or searched.
- **Recommended Remediation**: Centralize AI capabilities or document a synchronized key rotation procedure.

---

## 3. Low Priority / Maintenance Concerns

### 1. Package Manager Lockfile Inconsistency
- **Detail**: Both `pnpm-lock.yaml` and `package-lock.json` are present in the repository root and `apps/backend`.
- **Risk**: Monorepo is configured for `pnpm` (`packageManager: "pnpm@8.15.6"`). Running `npm install` accidentally creates out-of-sync dependency trees.
- **Recommended Remediation**: Delete stray `package-lock.json` files and commit only `pnpm-lock.yaml`.

### 2. Host Machine Git Root Anomaly
- **Detail**: The parent directory (`c:\Users\Animesh\Desktop`) has an initialized `.git` repository, tracking desktop files.
- **Risk**: Running git commands without specifying the `ArogyaMitra` directory could accidentally track or commit unintended files from the user's desktop into a parent git repository.
- **Recommended Remediation**: Ensure all git operations are strictly executed with Cwd set to `c:\Users\Animesh\Desktop\ArogyaM\ArogyaMitra`.
