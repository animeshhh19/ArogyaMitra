# Tech Stack

Evidence-backed technology stack specifications for the **ArogyaMitra** (Telemedicine Website) monorepo.

## 1. Monorepo & Build Tooling

| Technology | Version | Purpose | Configuration / Reference |
| :--- | :--- | :--- | :--- |
| **Node.js** | `>=20` | Runtime environment | `engines.node` in root & app `package.json` |
| **PNPM** | `8.15.6` | Monorepo package manager & workspace | `pnpm-workspace.yaml`, `packageManager` in `package.json` |
| **Turborepo** | `^2.0.6` | Task runner & build pipeline caching | `turbo.json`, scripts: `dev`, `build`, `start`, `preview` |
| **Husky** | `9.1.7` | Git pre-commit hooks runner | `.husky/`, `package.json` prepare script |
| **lint-staged** | `15.2.0` | Staged file linting & formatting | `package.json` |
| **npm-run-all2** | `5.0.0` | Parallel/sequential npm script coordination | `package.json` (`run-s --print-label "lint:*"`) |

---

## 2. Backend (`apps/backend`)

| Technology / Library | Version | Purpose | Location / Key Usage |
| :--- | :--- | :--- | :--- |
| **Express** | `^4.18.2` | HTTP REST API server | `apps/backend/src/app.js` |
| **Mongoose** | `^7.2.1` | MongoDB Object Data Modeling (ODM) | `apps/backend/src/models/`, `src/index.js` |
| **mongodb-memory-server** | `^11.3.0` | Embedded persistent local MongoDB (dev fallback) | `apps/backend/scripts/start-db.js` |
| **@clerk/backend** | `^3.20.1` | Server-side Clerk JWT session token verification | `apps/backend/src/middlewares/auth.js` |
| **@langchain/google-genai** | `^2.1.30` | Google Gemini embeddings integration (`text-embedding-004`) | `apps/backend/src/services/medicalEmbedding.service.js` |
| **@langchain/core** | `^1.1.44` | LangChain abstractions for vector search | `apps/backend/src/services/` |
| **livekit-server-sdk** | `^2.13.1` | WebRTC video/audio room token generation | `apps/backend/src/services/livekit.service.js` |
| **stripe** | `^22.1.1` | Stripe Checkout & webhook event processing | `apps/backend/src/services/payment.service.js` |
| **cloudinary** | `^1.41.3` | Doctor profile photo uploads & cloud asset storage | `apps/backend/src/controllers/doctor.controller.js` |
| **express-form-data** | `^2.0.23` | Multipart form parsing for file uploads | `apps/backend/src/app.js` |
| **joi** | `^17.13.3` | Request payload schema validation | `apps/backend/src/validations/`, `src/config/config.js` |
| **validator** | `^13.12.0` | String validation utilities (MongoDB ObjectID check) | `apps/backend/src/validations/custom.validation.js` |
| **helmet** | `^7.1.0` | HTTP security headers | `apps/backend/src/app.js` |
| **cors** | `^2.8.5` | Cross-Origin Resource Sharing handling | `apps/backend/src/app.js` |
| **express-mongo-sanitize** | `^2.2.0` | Sanitization against NoSQL query injection | `apps/backend/src/app.js` |
| **express-rate-limit** | `^7.3.1` | IP-based request rate limiting (auth routes) | `apps/backend/src/middlewares/rateLimiter.js` |
| **compression** | `^1.7.4` | Gzip HTTP response compression | `apps/backend/src/app.js` |
| **node-cron** | `^3.0.3` | Scheduled background consultation state transitions | `apps/backend/src/jobs/consultationCron.js` |
| **winston** | `^3.13.1` | Structured application logging | `apps/backend/src/config/logger.js` |
| **morgan** | `^1.10.0` | HTTP request logger middleware | `apps/backend/src/config/morgan.js` |
| **luxon** | `^3.5.0` | Timezone-aware date calculations | `apps/backend/src/controllers/`, `src/jobs/` |
| **pm2** | `^5.4.3` | Production process clustering & lifecycle manager | `apps/backend/ecosystem.config.json` |
| **nodemon** | `^2.0.22` | Development hot-reloading | `apps/backend/package.json` |

---

## 3. Frontend (`apps/frontend`)

| Technology / Library | Version | Purpose | Location / Key Usage |
| :--- | :--- | :--- | :--- |
| **Next.js** | `^16.1.4` | App Router fullstack React framework | `apps/frontend/src/app/` |
| **React** | `^18.3.1` / React 19 bundled | UI library (Next 16 bundles React 19 runtime) | `apps/frontend/src/` |
| **@clerk/nextjs** | `^7.9.7` | Client & server authentication for Next.js | `apps/frontend/src/proxy.js`, `src/app/clerk-provider.jsx` |
| **@clerk/ui** | `^1.40.0` | Clerk UI design themes | `apps/frontend/src/app/globals.css` |
| **ai** (Vercel AI SDK) | `^6.0.191` | Core streaming AI pipeline | `apps/frontend/src/app/api/ai/chat/route.js` |
| **@ai-sdk/google** | `^3.0.79` | Gemini AI model adapter (`gemini-2.5-flash`) | `apps/frontend/src/app/api/ai/chat/route.js` |
| **@ai-sdk/react** | `^3.0.193` | React hooks for AI streams (`useChat`) | `apps/frontend/src/app/patient/AI/` |
| **@google/genai** | `^1.20.0` | Direct Gemini SDK | `apps/frontend/src/app/api/ai/` |
| **livekit-client** | `^2.13.8` | Real-time WebRTC audio/video/data connection | `apps/frontend/src/features/consultation/` |
| **@livekit/components-react** | `^2.9.12` | LiveKit UI components & hooks (`useChat`, room context) | `apps/frontend/src/features/consultation/Chat/` |
| **@reduxjs/toolkit** | `^1.9.5` | Global client-side state management | `apps/frontend/src/store.js`, `src/reducers/` |
| **react-redux** | `^8.0.5` | React bindings for Redux | `apps/frontend/src/app/providers.jsx` |
| **@tanstack/react-query** | `^5.66.0` | Server state management, caching & data fetching | `apps/frontend/src/app/providers.jsx` |
| **Tailwind CSS** | `^3.4.17` | Utility-first CSS design system | `apps/frontend/src/app/globals.css`, `tailwind.config.js` |
| **Radix UI** | Various `^1.x` - `^2.x` | Accessible headless UI primitives | `apps/frontend/src/components/ui/` |
| **lucide-react** | `^0.454.0` | Comprehensive icon library | `apps/frontend/src/components/` |
| **framer-motion** / **motion** | `^7.10.3` / `^12.40.0` | Dynamic animations and micro-interactions | `apps/frontend/src/components/` |
| **gsap** | `^3.13.0` | High-performance timeline animation | `apps/frontend/src/components/` |
| **Three.js / React Three Fiber** | `^0.167.1` / `^9.6.1` | 3D graphics & interactive canvas | `apps/frontend/src/components/telemedicine-story/` |
| **react-hook-form** | `7.66.1` | Performant form state management | `apps/frontend/src/` |
| **zod** | `^3.23.8` | Client schema declaration & validation | `apps/frontend/src/` |
| **axios** | `^1.4.0` | HTTP client with Clerk auth interceptors | `apps/frontend/src/lib/axiosAuth.js` |
| **sonner** | `^1.7.1` | Toast notification system | `apps/frontend/src/app/layout.jsx` |
| **recharts** | `^3.8.1` | Declarative SVG charting library | `apps/frontend/src/app/doctor/home/` |
| **date-fns** & **luxon** | `^3.6.0` / `^3.5.0` | Date manipulation and formatting | `apps/frontend/src/utils/` |
