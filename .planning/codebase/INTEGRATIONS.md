# External Integrations & Services

Evidence-backed integration map detailing external APIs, services, and communication protocols in **ArogyaMitra**.

---

## 1. Authentication: Clerk

- **Frontend Integration**: `@clerk/nextjs` (v7 / Core 3)
  - Configured in `apps/frontend/src/app/clerk-provider.jsx` wrapping the Next.js root layout.
  - Custom proxy/middleware: `apps/frontend/src/proxy.js` protects patient, doctor, admin, and consultation route patterns using `auth.protect()`.
  - Sign-in / sign-up routes: `src/app/auth/login/[[...login]]/page.jsx` and `src/app/auth/register/[[...register]]/page.jsx` with role tagging in `unsafeMetadata.role` (`patient` vs `doctor`).
  - Session tokens: `apps/frontend/src/lib/axiosAuth.js` intercepts all Axios API requests to fetch a fresh token via `window.Clerk.session.getToken()` and attach it as the `authtoken` HTTP header.
- **Backend Integration**: `@clerk/backend` (v3)
  - Intercepted by `apps/backend/src/middlewares/auth.js`.
  - Verifies session tokens using `clerkClient.verifyToken(token, { jwtKey, authorizedParties })`.
  - Authorized parties are restricted to the normalized `WEB_FRONTEND_URL` to block token replay attacks across environments.
  - Role management: Roles reside in MongoDB, not Clerk. On first login, `/v1/auth/login-user` synchronizes the Clerk identity into MongoDB and associates the role.

---

## 2. Artificial Intelligence: Google Gemini & LangChain

- **Frontend AI Assistant**:
  - Endpoint: `apps/frontend/src/app/api/ai/chat/route.js` (POST)
  - Powered by Vercel AI SDK (`ai` v6) with `@ai-sdk/google` using `gemini-2.5-flash`.
  - Server-side system prompt construction: `apps/frontend/src/lib/aiSystemPrompt.js` enforces medical disclaimer boundaries and injects patient demographic context.
  - Built-in multi-step autonomous tool calls:
    - `symptom_checker`: Evaluates symptoms, potential causes, and red flags.
    - `lab_analyzer`: Parses standard diagnostic ranges and interprets abnormal values.
    - `medication_info`: Verifies dosages, interactions, and common side effects.
    - `vital_signs`: Flags out-of-range BP, HR, SpO2, and respiratory rates.
    - `search_medical_history`: Vector search across the patient's consultation notes and records.
  - Multimodal inputs: Accepts attached PDFs (lab reports) and images (rashes, scans).
  - Follow-up suggestions: `apps/frontend/src/app/api/ai/suggestions/route.js` generates context-aware follow-up queries.
- **Backend AI & RAG Engine**:
  - Service: `apps/backend/src/services/medicalEmbedding.service.js` using `@langchain/google-genai`.
  - Generates 3072-dimensional vector embeddings with Google's embedding model for patient medical records and consultations.
  - Database collection: `medicalembeddings` with MongoDB Atlas Vector Search index `medical_embedding_index` (cosine similarity, filtered by `patient`).
  - Rate limiting & usage control: Managed via `apps/backend/src/services/aiUsage.service.js` and `POST /v1/patient/ai-usage` (default 30 messages/hour).

---

## 3. Real-Time Telehealth & WebRTC: LiveKit

- **Backend LiveKit Service**:
  - Service: `apps/backend/src/services/livekit.service.js` utilizing `livekit-server-sdk`.
  - Generates secure, short-lived room tokens with scoped grants (`roomJoin: true`, `roomAdmin`, `canPublish`, `canSubscribe`).
  - Endpoints: `POST /v1/livekit/token` and `POST /v1/livekit/doctor/token`.
- **Frontend Consultation Room**:
  - Client: `apps/frontend/src/features/consultation/Chat/ConsultationRoom.jsx` using `@livekit/components-react` and `livekit-client`.
  - Audio/Video: Encrypted WebRTC streams with device toggles (camera, microphone, screen sharing).
  - Real-time consultation chat: In-room chat messaging powered by LiveKit data transport.
  - Signaling & status channels: Uses `useDataChannel("consultation")` to broadcast room events (e.g., consultation ended signals).
  - Background cron synchronization: `apps/backend/src/jobs/consultationCron.js` periodically checks and updates room states.

---

## 4. Payment Gateway: Stripe

- **Checkout Flow**:
  - Initiated in `apps/backend/src/services/payment.service.js` via Stripe Hosted Checkout Sessions (`stripe.checkout.sessions.create`).
  - Consultation pricing logic: Free consultations (`price <= 0`) bypass Stripe entirely and activate immediately.
  - Redirection: Successful payments redirect to `WEB_FRONTEND_URL/payment/success?session_id={CHECKOUT_SESSION_ID}`.
- **Payment Confirmation & Webhooks**:
  - Synchronous verification: Frontend success page calls `POST /v1/payment/confirm-payment` to verify session status directly with Stripe.
  - Asynchronous webhook: `POST /v1/payment/webhook` receives signed events (`checkout.session.completed`).
  - Middleware rule: `app.post("/v1/payment/webhook", express.raw({ type: "application/json" }))` is defined before `express.json()` in `apps/backend/src/app.js` to ensure cryptographic signature verification (`stripe.webhooks.constructEvent`).
  - Idempotency: `fulfillPayment` ensures payment and consultation creation is processed exactly once even if both webhook and client confirm.

---

## 5. Media & Asset Storage: Cloudinary

- **Profile Picture Uploads**:
  - Service: `apps/backend/src/controllers/doctor.controller.js` and `apps/backend/src/services/doctor.service.js`.
  - Upload mechanism: Receives multipart form uploads via `express-form-data`, cleans temporary files from `os.tmpdir()`, and uploads to Cloudinary with transformations.
  - Image domain whitelisting: `res.cloudinary.com` configured in `apps/frontend/next.config.ts` (along with `images.unsplash.com`).

---

## 6. Database: MongoDB (Atlas & Embedded Local)

- **MongoDB Atlas**:
  - Primary production/staging document database accessed via Mongoose.
  - Requires Atlas Vector Search for medical embedding RAG features (`medical_embedding_index`).
- **Embedded Local MongoDB**:
  - Implemented in `apps/backend/scripts/start-db.js` using `mongodb-memory-server`.
  - Automatically initializes when `MONGODB_URL` targets `127.0.0.1:27017` or `localhost:27017`.
  - Persists data locally to `apps/backend/data/db` using the WiredTiger storage engine.
