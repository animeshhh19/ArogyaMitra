Week 8 Project Journal — ArogyaMitra: AI-Assisted Real-Time Telemedicine Consultation Platform

Week 8 — Pilot Launch and Backend Monitoring (Part 2: Backend, Database and Auth)

| Field | Details |
|---|---|
| Course | UCS503 / UCS503P — Software Engineering |
| Institute | Thapar Institute of Engineering and Technology, Patiala |
| Project | ArogyaMitra: An AI-Assisted Real-Time Telemedicine Consultation Platform |
| Member | Ashish Bhagat — 1024170372 |
| Team Members | Animesh Sudhanshu — 1024170375, Ashish Bhagat — 1024170372, Devansh Rathaur — 1024170380 |
| My Part | Part 2 — Backend, Database and Auth |
| Project Stage | Pilot Validation — Round 1 |
| Week | Week 8 of 13 |

Objective for the Week

The objective of Week 8 was to release the platform to production and run the first round of the pilot with 10 to 15 pilot patients and 3 to 5 volunteer or simulated doctors, while keeping the backend stable and collecting the evaluation data.

Day 1 — Production Release

Promoted the tested release from staging to production through the pipeline and checked login, booking, payments in test mode and consultation access on the live environment.

Created the pilot doctor accounts, approved them through the admin portal, and set their availability and fees with the doctors for the pilot week.

Day 2 — Pilot Onboarding Support

Supported the onboarding session with the team, for example helping pilot patients sign up and making sure every account was synced correctly into MongoDB.

Added a short consent record to the patient profile, so each pilot user's agreement to take part and to share feedback is stored with a timestamp.

Day 3 — Monitoring the First Consultations

Monitored logs, health checks and error alerts while the first pilot consultations were booked and held.

Fixed a timezone issue where the booked-hour join window was computed in server time instead of IST, which blocked one early join, and released the fix the same day.

Day 4 — Metric Export

Wrote a script that exports the daily pilot data, for example bookings started and confirmed, join and connect timestamps, feedback ratings and uptime results, into a sheet the team can review.

Checked the exported numbers against the admin analytics view to make sure both use the same definitions for time-to-connect and booking completion rate.

Day 5 — Backend Issue Log

Collected backend issues reported by pilot users and the team, for example a doctor-available alert sent twice and a slow consultation history load for a doctor with many records.

Prioritised the issues with the team into must-fix before the second round and later improvements.

Day 6 — Integration and Review

Reviewed the first round with the team, going through the metrics, the clarity ratings and the issue log for the backend, frontend and real-time layers.

Logged the remaining backend work for next week: fixes from the first round, a second pilot round, and comparing the metrics across both rounds.

Week 8 Deliverables

Production release through the CI/CD pipeline.

Pilot doctor and patient accounts set up, with consent records.

Same-day fix for the join window timezone issue.

Daily export of pilot metrics consistent with the analytics endpoints.

Prioritised backend issue log from the first pilot round.

Individual Contribution

This week I released the backend to production, set up and supported the pilot accounts, monitored the backend during the first round of the pilot, fixed the issues that blocked users, and exported the data needed for the evaluation metrics.

Note: The fixes from the first round, the second pilot round and the final evaluation are not yet done, Week 8 focused on running the first round of the pilot. These are planned for the coming weeks per the proposal's iteration plan.
