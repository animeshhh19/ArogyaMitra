Week 7 Project Journal — ArogyaMitra: AI-Assisted Real-Time Telemedicine Consultation Platform

Week 7 — End-to-End UI Testing, Performance and Accessibility (Part 1: Frontend and Patient/Doctor Portal)

| Field | Details |
|---|---|
| Course | UCS503 / UCS503P — Software Engineering |
| Institute | Thapar Institute of Engineering and Technology, Patiala |
| Project | ArogyaMitra: An AI-Assisted Real-Time Telemedicine Consultation Platform |
| Member | Animesh Sudhanshu — 1024170375 |
| Team Members | Animesh Sudhanshu — 1024170375, Ashish Bhagat — 1024170372, Devansh Rathaur — 1024170380 |
| My Part | Part 1 — Frontend and Patient/Doctor Portal |
| Project Stage | Third Iteration — Testing and Pilot Readiness |
| Week | Week 7 of 13 |

Objective for the Week

The objective of Week 7 was to make the frontend ready for the pilot: add end-to-end UI tests, make the portal fast enough on low-to-mid range devices, fix accessibility issues and prepare the onboarding pages for pilot users.

Day 1 — Patient Flow UI Tests

Wrote end-to-end UI tests for the patient side using the seeded test environment, for example signing in, finding a doctor, booking a free and a paid slot, and using the AI assistant.

Added the tests to the GitHub Actions pipeline so they run against staging before a release.

Day 2 — Doctor and Admin Flow UI Tests

Wrote end-to-end UI tests for the doctor and admin sides, for example approving a new doctor, setting availability, joining a consultation and writing notes.

Fixed flaky tests by waiting for real page states instead of fixed delays.

Day 3 — Performance on Low-End Devices

Measured the main pages with Lighthouse on a throttled mobile profile, in line with the proposal's low-to-mid range device constraint.

Reduced the load time by loading the video room and PDF components only when they are needed, compressing images and removing unused component code.

Day 4 — Accessibility

Checked the portal with keyboard-only navigation and a screen reader, and added missing labels to form fields and icon buttons.

Fixed colour contrast issues in the status badges and made the emergency response in the assistant chat readable without relying on colour alone.

Day 5 — Pilot Onboarding Pages

Built a short getting-started guide for patients and doctors explaining how to book, how to join inside the booked hour and what the AI assistant can and cannot do.

Added a consent screen shown on first sign-in during the pilot, and made loading, empty and error states consistent across all pages.

Day 6 — Integration and Review

Did a joint test with the team running the full end-to-end suite across all three layers on staging, and fixed the frontend failures it found.

Went through the pilot readiness checklist with the team and logged the remaining frontend work: supporting pilot users and fixing issues they report.

Week 7 Deliverables

End-to-end UI tests for patient, doctor and admin flows running in CI.

Faster page loads on low-end devices through lazy loading and smaller bundles.

Accessibility fixes for labels, keyboard navigation and contrast.

Getting-started guide and pilot consent screen.

Consistent loading, empty and error states across the portal.

Individual Contribution

This week I prepared Part 1 for the pilot: added end-to-end UI tests to the pipeline, improved performance on low-end devices, fixed accessibility issues and built the onboarding pages for pilot users.

Note: The pilot with test users and the fixes from it are not yet done, Week 7 focused on testing and pilot readiness. These are planned for the coming weeks per the proposal's iteration plan.
