# System Architecture

Comprehensive architecture documentation for **ArogyaMitra** (Telemedicine Platform).

---

## 1. High-Level Architecture Overview

ArogyaMitra operates as a modern monorepo organized via PNPM Workspaces and Turborepo, featuring a Next.js App Router frontend and an Express REST API backend.

```
+-------------------------------------------------------------------------+
|                               Client Browser                            |
|  - Next.js 16 App Router UI (React 19 / Tailwind / Radix / Three.js)    |
|  - Redux Toolkit (Session & Search) + React Query (Server Cache)       |
|  - LiveKit Client (Audio / Video / Data Channels)                       |
+-------------------+--------------------------------+--------------------+
                    |                                |
       (Next.js Route Handlers)                      | (Axios with Clerk JWT)
                    v                                v
+------------------------------------+  +------------------------------------+
|     Next.js API Server (Edge/Node) |  |        Express REST API (v1)       |
|  - src/app/api/ai/chat/route.js    |  |  - Auth & Role Sync Middleware     |
|  - src/app/api/ai/suggestions/     |  |  - Doctor / Patient / Admin APIs   |
|  - Gemini 2.5 Flash Vercel AI SDK  |  |  - Stripe Checkout & Webhooks      |
|  - Server-side Prompt Injection    |  |  - LiveKit Token Generation        |
+-------------------+----------------+  |  - Consultation State Cron Jobs    |
                    |                   +------------------+-----------------+
                    |                                      |
                    | (Hourly Usage & Embeddings RAG)      |
                    +-------------------+------------------+
                                        v
                 +---------------------------------------------+
                 |             External Services & DB          |
                 |  - Clerk: Identity & Auth Tokens            |
                 |  - MongoDB Atlas: Document Store & Vectors  |
                 |  - LiveKit Cloud: WebRTC Video & Data Room  |
                 |  - Stripe: Payment Processing               |
                 |  - Cloudinary: Doctor Profile Assets        |
                 |  - Google Gemini: LLM & Embedding Models    |
                 +---------------------------------------------+
```

---

## 2. Monorepo Organization

- **Workspace Engine**: PNPM Workspace (`pnpm-workspace.yaml` defining `apps/*`).
- **Pipeline Orchestrator**: Turborepo (`turbo.json`) handles tasks with topological ordering:
  - `dev`: Concurrent execution of backend and frontend servers.
  - `build`: Production compilation (`next build` for frontend, dependency check for backend).
  - `lint`: Code quality and formatting validation.
  - `start`: Production process startup (pm2 for backend, `next start` for frontend).

---

## 3. Backend Architecture (`apps/backend`)

The backend follows an idiomatic layered Controller-Service-Model architecture in CommonJS:

### Layer Responsibilities
1. **Routing (`src/routes/v1/`)**:
   - Maps URL patterns (`/v1/auth`, `/v1/doctor`, `/v1/patient`, `/v1/consultation`, `/v1/livekit`, `/v1/payment`, `/v1/admin`) to validation rules and controller actions.
2. **Validation Middleware (`src/middlewares/validate.js`)**:
   - Compiles Joi schemas (`src/validations/`) against `req.params`, `req.query`, and `req.body`.
   - Rejects malformed requests with `400 Bad Request` before invoking business logic.
3. **Authentication & Authorization (`src/middlewares/auth.js`, `adminAuth.js`)**:
   - Decodes Clerk session token from `req.headers.authtoken`.
   - Populates `req.user = { uid, email, role }`.
   - Role enforcement checks permissions against MongoDB user documents.
4. **Controllers (`src/controllers/`)**:
   - Thin handlers using `catchAsync` to handle async operations without manual `try/catch` boilerplate.
   - Extracts parameters and delegates logic to services.
5. **Services (`src/services/`)**:
   - Core domain logic, external API calls (Stripe, LiveKit, Cloudinary, Gemini), and database queries.
6. **Data Models (`src/models/`)**:
   - Mongoose schemas with indexing, timestamps, and schema-level validation plugins.
7. **Background Jobs (`src/jobs/consultationCron.js`)**:
   - Uses `node-cron` to periodically transition consultation lifecycle states (Scheduled -> In Progress -> Completed/Expired).
8. **Error Handling Pipeline (`src/middlewares/error.js`)**:
   - Transforms unknown errors into standardized `ApiError` instances.
   - Sends consistent JSON payloads: `{ code: number, message: string, stack?: string }`.

---

## 4. Frontend Architecture (`apps/frontend`)

The frontend is built on Next.js 16 App Router using modern React architectural patterns:

### Directory & Route Architecture
- **Root Layout (`src/app/layout.jsx`)**:
  - Global providers: ClerkProvider, Redux Provider, TanStack React Query Client, Theme Provider, Sonner Toaster.
  - Global font configurations and CSS imports (`globals.css`).
- **Proxy Middleware (`src/proxy.js`)**:
  - Uses `clerkMiddleware` and `createRouteMatcher` to secure `/patient(.*)`, `/doctor(.*)`, `/admin(.*)`, and `/consultation(.*)`.
- **Role-Based Portals**:
  - **Public Pages**: Landing (`/`), About (`/about`), How It Works (`/how-it-works`), Research (`/research`), Services (`/services`).
  - **Auth Flows**: Prebuilt Clerk components hosted in catch-all routes under `src/app/auth/`.
  - **Patient Portal (`src/app/patient/`)**:
    - Dashboard, Doctor directory & booking, Consultations list, Medical Records, AI Consultation (`/patient/AI`), Calendar, Profile, Settings.
  - **Doctor Portal (`src/app/doctor/`)**:
    - Dashboard home, Consultation manager, Patient roster, Profile & Availability editor.
  - **Admin Portal (`src/app/admin/`)**:
    - Platform metrics overview, Doctor approval/rejection manager, Patient roster.
  - **Telehealth Room (`src/app/consultation/[consultationId]/`)**:
    - Dedicated full-screen consultation interface with LiveKit room, WebRTC video tiles, and real-time chat.

### State Management Strategy
- **Redux Toolkit (`src/store.js`)**:
  - `userReducer`: Holds active user profile, authenticated role, and preferences.
  - `searchReducer`: Manages doctor directory filtering parameters, specialty selections, and search terms.
- **TanStack React Query (`v5`)**:
  - Manages asynchronous remote server state, query caching, deduplication, and invalidation upon mutations.

---

## 5. Security Architecture

1. **Authentication Boundary**: Clerk handles cryptographic token minting, identity federation, MFA, and credential storage.
2. **Origin Validation (`authorizedParties`)**: The backend rejects Clerk tokens that do not originate from `WEB_FRONTEND_URL`.
3. **Strict Parameter Allowlisting**: Doctor and Patient profile updates accept only specific mutable fields defined in Joi validation schemas, preventing privilege escalation (e.g., modifying `approvalStatus` or `role`).
4. **NoSQL Injection Defense**: `express-mongo-sanitize` strips `$` and `.` operators from client inputs.
5. **Secure Webhook Verification**: Stripe webhooks verify raw request signatures using `stripe.webhooks.constructEvent` with `STRIPE_WEBHOOK_SECRET`.
6. **Rate Limiting**: IP-based rate limiting on sensitive auth endpoints and user-level rate limiting on generative AI endpoints.
