# Testing Strategy & Verification Guide

Documentation on testing status, verification workflows, and testing gaps for **ArogyaMitra**.

---

## 1. Automated Test Suite Status

> [!IMPORTANT]
> **No Automated Test Framework is Configured.**
> As explicitly documented in `AGENTS.md` (lines 76-78):
> *"There is no Jest, Vitest, or any test runner configured. Do not assume tests exist or run any test command."*

### Current State
- **Unit Tests**: None.
- **Integration Tests**: None.
- **End-to-End (E2E) Tests**: None (no Playwright or Cypress).
- **Test Coverage**: 0% automated coverage across frontend and backend.

### Vestigial / Scaffolding Test References
1. **`mongodb-memory-server`**: Listed in `apps/backend/package.json` under `devDependencies`. Used by `apps/backend/scripts/start-db.js` for standalone persistent local database execution rather than test suites.
2. **`NODE_ENV=test`**: Supported in `apps/backend/src/config/config.js` (`MONGODB_URL + "-test"`) and `apps/backend/src/app.js` (disables Morgan logger), inherited from an initial Express boilerplate.

---

## 2. Quality Gates & Verification Pipeline

In the absence of automated test suites, quality control relies on static analysis, type/lint checks, and build verification:

### 1. Static Analysis & Linting
```bash
# Run all linters across monorepo
pnpm lint

# Target specific packages
pnpm -F=backend lint       # ESLint 9 with pretty reporter on backend
pnpm -F=frontend lint      # ESLint 8 on frontend
```

### 2. Build Verification
```bash
# Validates Next.js compilation, React bundling, and asset pipelines
pnpm build
```

### 3. Pre-Commit Verification
The Husky pre-commit hook runs `pnpm lint-staged` before every commit, ensuring that modified JavaScript and JSX files comply with Prettier formatting and ESLint rules.

---

## 3. Manual & Interactive Verification Workflows

### 1. Database Seeding Verification
The backend includes a comprehensive suite of data seeders with dependency enforcement (`docs/seeding.md`):

```bash
# Seed complete dataset in dependency order
pnpm -F=backend seed:all

# Seed individual domains
pnpm -F=backend seed:doctor       # Doctors with specialties & availability
pnpm -F=backend seed:patient      # Patients with profiles
pnpm -F=backend seed:consultation # Bookings across states (scheduled, completed)
pnpm -F=backend seed:embeddings   # AI search vectors (calls Gemini text-embedding-004)
pnpm -F=backend seed:admin        # Creates admin in Clerk + MongoDB
pnpm -F=backend seed:logins       # Seeds fixed doctor/patient credentials (uses DEMO_* env)
```

### 2. Payment Integration Testing
Stripe Checkout and Webhooks must be verified using the Stripe CLI forwarding locally:

```bash
# Forward Stripe test events to the local backend webhook endpoint
stripe listen --forward-to localhost:8000/v1/payment/webhook
```
- Test with standard Stripe test card: `4242 4242 4242 4242` (any future expiry, any 3-digit CVC).
- Verify payment confirmation in `/payment/success` and backend database fulfillment.

### 3. AI Assistant Verification
Verify streaming and tool execution in `/patient/AI`:
- Verify chat streaming with model reasoning.
- Validate multi-tool triggers: `symptom_checker`, `vital_signs`, `lab_analyzer`.
- Upload test documents (blood test report PDF or skin symptom image) to verify multimodal comprehension.
- Inspect rate limit handling by testing consecutive queries up to the hourly threshold.

### 4. Telehealth Video & Chat Verification
- Open two separate browser contexts (one signed in as doctor, one as patient).
- Join consultation room at `/consultation/[consultationId]`.
- Verify mutual WebRTC video/audio track publication, camera/mic toggling, and LiveKit data channel chat synchronization.
