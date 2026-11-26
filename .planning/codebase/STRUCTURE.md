# Repository Structure & Directory Map

Detailed file and directory layout for **ArogyaMitra** (Telemedicine Platform).

---

## 1. Monorepo Root Layout

```
ArogyaM/
├── ArogyaMitra/                     # Primary monorepo repository
│   ├── .github/                     # GitHub workflows and issue templates
│   ├── .husky/                      # Git pre-commit hooks (lint-staged)
│   ├── .planning/                   # Project planning, specifications, and codebase maps
│   │   └── codebase/                # Codebase intelligence & architectural documentation
│   ├── apps/                        # Monorepo application packages
│   │   ├── backend/                 # Express + Mongoose REST API server
│   │   └── frontend/                # Next.js 16 App Router full-stack web application
│   ├── docs/                        # Technical documentation & guides
│   │   ├── ai-assistant.md          # AI Assistant architecture, RAG vector index, prompts
│   │   ├── branding.md              # Rebranding checklist, colors, logos, metadata
│   │   ├── configuration.md         # Environment variables & third-party service setup
│   │   ├── demo-mode.md             # Demo accounts setup & usage
│   │   ├── payments.md              # Stripe Checkout & webhook integration guide
│   │   └── seeding.md               # Database seeding order & data generation
│   ├── .prettierrc                  # Monorepo code style formatting rules
│   ├── AGENTS.md                    # Coding agent guide & architectural invariants
│   ├── LICENCE                      # MIT License
│   ├── README.md                    # Repository README & project overview
│   ├── package.json                 # Monorepo root scripts & dev dependencies
│   ├── pnpm-lock.yaml               # PNPM locked dependency graph
│   ├── pnpm-workspace.yaml          # Defines apps/* workspace members
│   └── turbo.json                   # Turborepo task pipeline configuration
```

---

## 2. Backend Application (`apps/backend`)

```
apps/backend/
├── data/                            # Local database directory (when using embedded Mongo)
├── scripts/
│   └── start-db.js                  # Standalone/embedded MongoDB runner using MongoMemoryServer
├── src/
│   ├── app.js                       # Express application setup, middleware stack, webhook routes
│   ├── index.js                     # Server entrypoint, MongoDB connection, cron startup
│   ├── clerk/                       # Clerk client configuration & helpers
│   ├── config/
│   │   ├── config.js                # Joi-validated environment configuration
│   │   ├── logger.js                # Winston logger configuration
│   │   └── morgan.js                # Morgan HTTP request logging setup
│   ├── controllers/                 # Request handlers mapping routes to services
│   │   ├── admin.controller.js
│   │   ├── auth.controller.js
│   │   ├── consultation.controller.js
│   │   ├── doctor.controller.js
│   │   ├── livekit.controller.js
│   │   ├── patient.controller.js
│   │   └── payment.controller.js
│   ├── jobs/
│   │   └── consultationCron.js      # Background scheduled jobs for consultation state transitions
│   ├── middlewares/                 # Express middleware functions
│   │   ├── adminAuth.js             # Verifies admin privileges
│   │   ├── auth.js                  # Clerk session token extraction and verification
│   │   ├── error.js                 # Global error conversion and JSON formatting
│   │   ├── rateLimiter.js           # Endpoint rate limiting rules
│   │   └── validate.js              # Joi request validation interceptor
│   ├── models/                      # Mongoose schema definitions
│   │   ├── aiConversation.model.js  # AI chat message history storage
│   │   ├── aiUsage.model.js         # Hourly rate limit counter per patient
│   │   ├── consultation.model.js    # Consultation bookings and appointment details
│   │   ├── doctor.model.js          # Doctor profiles, qualifications, and schedules
│   │   ├── medicalEmbedding.model.js# RAG vector storage with Atlas Vector Search index
│   │   ├── patient.model.js         # Patient demographics and health profiles
│   │   ├── payment.model.js         # Stripe transaction logs
│   │   └── user.model.js            # Core user identity linked to Clerk ID & role
│   ├── routes/v1/                   # RESTful API route definitions
│   │   ├── admin.route.js
│   │   ├── auth.route.js
│   │   ├── consultation.route.js
│   │   ├── doctor.route.js
│   │   ├── index.js                 # Central v1 route aggregator
│   │   ├── livekit.route.js
│   │   ├── patient.route.js
│   │   └── payment.route.js
│   ├── seeders/                     # Database seed scripts
│   │   ├── admin.seeder.js
│   │   ├── all.seeder.js
│   │   ├── consultation.seeder.js
│   │   ├── doctor.seeder.js
│   │   ├── embedding.seeder.js
│   │   ├── loginAccounts.seeder.js
│   │   └── patient.seeder.js
│   ├── services/                    # Business logic and external service integrations
│   │   ├── admin.service.js
│   │   ├── ai.service.js
│   │   ├── aiConversation.service.js
│   │   ├── aiUsage.service.js
│   │   ├── auth.service.js
│   │   ├── consultation.service.js
│   │   ├── doctor.service.js
│   │   ├── embedding.service.js
│   │   ├── livekit.service.js
│   │   ├── medicalEmbedding.service.js
│   │   ├── patient.service.js
│   │   └── payment.service.js
│   ├── utils/
│   │   ├── ApiError.js              # Standardized HTTP error class
│   │   ├── catchAsync.js            # Async wrapper eliminating boilerplate try/catch
│   │   └── pick.js                  # Object property filtering helper
│   └── validations/                 # Joi request schemas
│       ├── custom.validation.js     # Custom validators (e.g., MongoDB ObjectId)
│       ├── doctor.validation.js     # Doctor profile update schemas
│       └── patient.validation.js    # Patient profile update schemas
├── .env.example                     # Backend environment variable template
├── ecosystem.config.json            # PM2 process configuration
├── eslint.config.mjs                # ESLint 9 flat configuration
└── package.json                     # Backend scripts and dependencies
```

---

## 3. Frontend Application (`apps/frontend`)

```
apps/frontend/
├── public/                          # Static assets, branding logos, icons, favicon
├── src/
│   ├── app/                         # Next.js App Router root
│   │   ├── layout.jsx               # Root HTML wrapper with providers and sonner toaster
│   │   ├── page.jsx                 # Platform landing page
│   │   ├── globals.css              # Tailwind base styles, theme variables, custom scrollbars
│   │   ├── manifest.js              # Dynamic Web App Manifest generator
│   │   ├── providers.jsx            # Redux & TanStack Query client providers
│   │   ├── clerk-provider.jsx       # Clerk authentication wrapper
│   │   ├── not-found.jsx            # Custom 404 handler
│   │   ├── about/                   # About Us page
│   │   ├── how-it-works/            # How ArogyaMitra Works page
│   │   ├── research/                # Telehealth research & clinical studies page
│   │   ├── services/                # Healthcare services catalog
│   │   ├── auth/                    # Authentication catch-all routes
│   │   │   ├── login/[[...login]]/  # Clerk SignIn component host
│   │   │   └── register/[[...register]]/ # Clerk SignUp component host
│   │   ├── api/ai/                  # Server-side AI route handlers
│   │   │   ├── chat/route.js        # Streaming conversational AI with multi-tool calling
│   │   │   └── suggestions/route.js # Context-aware prompt suggestions
│   │   ├── patient/                 # Patient Portal
│   │   │   ├── layout.jsx           # Patient portal layout & navigation bar
│   │   │   ├── dashboard/           # Patient summary dashboard
│   │   │   ├── doctors/             # Doctor discovery & specialty filter directory
│   │   │   ├── consultation/        # Step-by-step booking & slot selection wizard
│   │   │   ├── consultations/       # Upcoming and completed consultation records
│   │   │   ├── AI/                  # Interactive AI Medical Assistant chat UI
│   │   │   ├── medical-records/     # Uploaded documents and health records
│   │   │   ├── calendar/            # Patient appointment schedule calendar
│   │   │   ├── profile/             # Demographics and medical history profile editor
│   │   │   └── settings/            # Notification & account preferences
│   │   ├── doctor/                  # Doctor Portal
│   │   │   ├── layout.jsx           # Doctor portal layout & navigation bar
│   │   │   ├── home/                # Doctor dashboard with consultation analytics
│   │   │   ├── consultations/       # Patient appointment queue & status actions
│   │   │   ├── patients/            # Historical patient consultation list
│   │   │   └── profile/             # Profile, biography, pricing, and availability hours
│   │   ├── admin/                   # Admin Portal
│   │   │   ├── layout.jsx           # Admin portal layout
│   │   │   ├── page.jsx             # Key platform statistics and doctor verification queue
│   │   │   └── doctors/             # Comprehensive doctor verification & status management
│   │   ├── consultation/            # Full-screen Consultation Room
│   │   │   └── [consultationId]/    # Live video call, chat, and consultation tools
│   │   └── payment/                 # Payment status callbacks
│   │       ├── success/             # Stripe return redirect & payment confirmation
│   │       └── cancel/              # Stripe checkout cancellation redirect
│   ├── components/                  # Reusable UI components
│   │   ├── DataTable.jsx            # Sortable, paginated data table
│   │   ├── ImageUpload.jsx          # Profile image file resizer & upload helper
│   │   ├── InputField.jsx           # Standardized form input field with error messaging
│   │   ├── Logo.jsx                 # Responsive branding logo component
│   │   ├── PulseOrb.jsx             # Animated status indicator orb
│   │   ├── RadioCard.jsx            # Selectable card for booking options
│   │   ├── Search.jsx               # Search bar with debounced input
│   │   ├── demo/                    # Demo mode account switcher banner
│   │   ├── header/                  # Section header wrappers
│   │   ├── home/                    # Landing page hero, features, testimonials sections
│   │   ├── layout/                  # Portal sidebars, mobile drawers, wrappers
│   │   ├── navbar/                  # Public top navigation bar
│   │   ├── pagination/              # Pagination controls
│   │   ├── telemedicine-story/      # Three.js 3D visual story components
│   │   └── ui/                      # Radix UI and Tailwind-styled design system atoms
│   ├── constants/                   # Static lookup values, specialties, and navigation routes
│   ├── features/                    # Domain feature modules
│   │   ├── admin/PatientManager.jsx # Patient management view
│   │   ├── consultation/Chat/       # LiveKit room and consultation chat components
│   │   └── doctor/                  # Doctor specific components
│   ├── hooks/                       # Custom React hooks
│   ├── lib/                         # Client and server utility libraries
│   │   ├── aiDataParts.js           # Multi-tool parsing helpers for AI streams
│   │   ├── aiSystemPrompt.js        # Server-side system prompt for Gemini
│   │   ├── aiUsage.js               # AI message quota checking helper
│   │   ├── axiosAuth.js             # Axios instance attaching Clerk session token
│   │   ├── sessionUser.js           # User session extraction helper
│   │   └── utils.js                 # Tailwind class merging utility (`cn`)
│   ├── proxy.js                     # Next.js middleware protecting portal routes via Clerk
│   ├── reducers/                    # Redux Toolkit slices (`userSlice`, `searchSlice`)
│   ├── services/                    # API client services wrapping backend endpoints
│   ├── site.config.js               # Central branding, site title, and theme configuration
│   └── store.js                     # Redux store definition
├── .env.example                     # Frontend environment variable template
├── next.config.ts                   # Next.js compiler & allowed remote image domains
├── tailwind.config.js               # Tailwind theme, colors, and keyframe animations
└── package.json                     # Frontend scripts and dependencies
```
