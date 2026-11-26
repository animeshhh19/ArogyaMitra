# Coding Conventions & Development Standards

Evidence-backed coding style, formatting standards, and development conventions for **ArogyaMitra**.

---

## 1. Code Formatting & Style Standards

The project enforces code formatting via Prettier with monorepo-wide configuration in `.prettierrc`:

```json
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "useTabs": false,
  "trailingComma": "all",
  "printWidth": 80
}
```

### Formatting Invariants
- **Semicolons**: Always required (`"semi": true`).
- **Quotes**: Double quotes for strings (`"singleQuote": false`), unless escaping requires single quotes.
- **Indentation**: 2 spaces (no hard tabs).
- **Trailing Commas**: Required on multi-line objects, arrays, and function arguments (`"all"`).
- **Line Length**: Soft maximum of 80 characters.

---

## 2. Git Hygiene & Pre-Commit Hooks

- **Husky & lint-staged**:
  - Managed via Husky `9.1.7` in `.husky/`.
  - Runs `pnpm lint-staged` before every commit on staged `.js` and `.jsx` files.
  - Automatically formats with Prettier and checks for lint errors.
- **Commit Message Conventions**:
  - Follow Conventional Commits format: `<type>: <short description>`
  - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
  - Examples from repository git history:
    - `feat: implement AI usage tracking and limits; add validation and update routes for patient and doctor profiles`
    - `docs: update README and add new screenshots; remove outdated images`
    - `feat: add create-issue skill and GitHub issues guidance to AGENTS.md`

---

## 3. Linting Architecture

The monorepo uses different ESLint versions and configurations across the backend and frontend:

### Backend Linting (`apps/backend`)
- **Engine**: ESLint 9 using Flat Config (`eslint.config.mjs`).
- **Rules**:
  - `"no-unused-vars": "warn"`
  - `"no-undef": "warn"`
- **Formatter**: `eslint-formatter-pretty` for clear terminal output.
- **Script**: `pnpm -F=backend lint` (runs `eslint src/**/*.js -f pretty --color`).

### Frontend Linting (`apps/frontend`)
- **Engine**: ESLint 8 legacy configuration using `eslint-config-react-app`.
- **Rules**:
  - `"no-unused-vars": "error"` (with exemption for identifiers prefixed with `_`).
  - `"react-hooks/exhaustive-deps": "off"`.
- **Script**: `pnpm -F=frontend lint` (runs `eslint src/**/*.js src/**/*.jsx -f pretty --color`).

---

## 4. Frontend Conventions

### Component Architecture
- **File Extensions**: Use `.jsx` for all React component files, and `.js` for pure utility functions, constants, and service modules.
- **Naming Conventions**:
  - Component files: PascalCase (e.g., `ConsultationRoom.jsx`, `PatientManager.jsx`, `PublicNavbar.jsx`).
  - Utilities and hooks: camelCase (e.g., `axiosAuth.js`, `useDebounce.js`, `aiSystemPrompt.js`).
  - Constants: UPPER_SNAKE_CASE (e.g., `SIGN_IN_URL`, `SPECIALTIES`).
- **Styling Conventions**:
  - Tailwind utility classes are primary.
  - Use `cn(...)` from `src/lib/utils.js` (combining `clsx` and `tailwind-merge`) when conditionally merging class names.
  - Radix UI primitives paired with Tailwind for interactive elements.
- **Next.js App Router Conventions**:
  - Server components by default. Add `"use client"` directive at the top of files that require state, effects, browser APIs, or React Context.
  - Route files strictly use `page.jsx`, `layout.jsx`, and `not-found.jsx`.
  - API route handlers export named HTTP verb functions (`export async function POST(req)`, `GET`, `PATCH`).

---

## 5. Backend Conventions

### Layer Isolation & Request Lifecycle
- **Module System**: CommonJS (`require` / `module.exports`).
- **Async Handling**: Wrap all controller handlers in `catchAsync(async (req, res) => { ... })` from `src/utils/catchAsync.js` to avoid unhandled promise rejections.
- **Input Validation**:
  - Every mutating endpoint must define a Joi validation schema in `src/validations/`.
  - Pass the schema into `validate(schema)` middleware before the controller.
- **Error Handling**:
  - Throw custom `ApiError(httpStatus.STATUS_CODE, "Descriptive error message")` from services or controllers.
  - The centralized error middleware (`src/middlewares/error.js`) converts MongoDB/Joi errors to standard HTTP response formats.
- **Security & Authorization**:
  - User identity is verified by `auth.js` middleware, which sets `req.user`.
  - Mutating operations (e.g., `PATCH /v1/doctor/:id`) strictly check `req.user.uid` against the resource owner's ID to prevent cross-tenant modifications.
