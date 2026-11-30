Week 7 Project Journal — ArogyaMitra: AI-Assisted Real-Time Telemedicine Consultation Platform

Week 7 — End-to-End Testing, Load Testing and Monitoring (Part 2: Backend, Database and Auth)

| Field | Details |
|---|---|
| Course | UCS503 / UCS503P — Software Engineering |
| Institute | Thapar Institute of Engineering and Technology, Patiala |
| Project | ArogyaMitra: An AI-Assisted Real-Time Telemedicine Consultation Platform |
| Member | Ashish Bhagat — 1024170372 |
| Team Members | Animesh Sudhanshu — 1024170375, Ashish Bhagat — 1024170372, Devansh Rathaur — 1024170380 |
| My Part | Part 2 — Backend, Database and Auth |
| Project Stage | Third Iteration — Testing and Pilot Readiness |
| Week | Week 7 of 13 |

Objective for the Week

The objective of Week 7 was to make the backend ready for the pilot: add end-to-end tests to the pipeline, test the booking and payment logic under load, review database performance, and set up monitoring for the reliability metric.

Day 1 — End-to-End Test Setup

Set up an end-to-end test environment with a seeded test database, test accounts for a patient, a doctor and an admin, and Stripe in test mode.

Added a script that resets and reseeds the test database before each run, so the tests do not depend on data left behind by earlier runs.

Day 2 — End-to-End Backend Flows

Wrote end-to-end tests for the main backend flows, for example doctor signup and approval, free booking, paid booking through the webhook, joining inside the booked hour and auto-closing a past consultation.

Added these tests to the GitHub Actions pipeline so they run against staging before a release can be promoted to production.

Day 3 — Load and Concurrency Testing

Ran load tests on the booking endpoint, for example many patients trying to book the same slot at once, and confirmed that only one booking succeeds.

Tested repeated and out-of-order Stripe webhook calls under load and fixed a race between the webhook and the confirm-payment fallback by making the status change a single atomic update.

Day 4 — Database Review and Backups

Reviewed slow queries with the Atlas profiler and added compound indexes for doctor discovery and consultation history, for example on doctor, status and date together.

Turned on scheduled backups for the production cluster and tested restoring a backup into a separate cluster.

Day 5 — Monitoring and Reliability

Added health check endpoints for login, booking and consultation access, and set up an external uptime monitor that checks them at regular intervals.

Added structured request logging with request IDs and an alert for repeated server errors, so issues during the pilot can be traced quickly.

Day 6 — Integration and Review

Did a joint test with the team running the full end-to-end suite across backend, frontend and real-time layers on staging, and fixed the failures it found.

Prepared a pilot readiness checklist with the team covering accounts, monitoring, backups and support contacts, and logged the remaining backend work: production release for the pilot and fixes found during the pilot.

Week 7 Deliverables

End-to-end test environment with seeded data and Stripe test mode.

End-to-end backend tests running in the CI pipeline before promotion.

Load and concurrency tests for booking and payment fulfilment, with the race condition fixed.

Index review, compound indexes and tested production backups.

Health checks, uptime monitoring and structured logging for the reliability metric.

Individual Contribution

This week I prepared the Part 2 backend for the pilot: added end-to-end tests to the pipeline, tested booking and payments under load, improved database performance, set up backups, and added the monitoring used to measure uptime.

Note: The pilot with test users and the fixes from it are not yet done, Week 7 focused on testing and pilot readiness. These are planned for the coming weeks per the proposal's iteration plan.
