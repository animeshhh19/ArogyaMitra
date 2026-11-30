Week 9 Project Journal — ArogyaMitra: AI-Assisted Real-Time Telemedicine Consultation Platform

Week 9 — Pilot Fixes, Second Round and Metric Comparison (Part 2: Backend, Database and Auth)

| Field | Details |
|---|---|
| Course | UCS503 / UCS503P — Software Engineering |
| Institute | Thapar Institute of Engineering and Technology, Patiala |
| Project | ArogyaMitra: An AI-Assisted Real-Time Telemedicine Consultation Platform |
| Member | Ashish Bhagat — 1024170372 |
| Team Members | Animesh Sudhanshu — 1024170375, Ashish Bhagat — 1024170372, Devansh Rathaur — 1024170380 |
| My Part | Part 2 — Backend, Database and Auth |
| Project Stage | Pilot Validation — Round 2 |
| Week | Week 9 of 13 |

Objective for the Week

The objective of Week 9 was to fix the backend issues found in the first pilot round, run a second round with the same users, and compare time-to-connect and booking completion rate across the two rounds as planned in the proposal.

Day 1 — Notification and Performance Fixes

Fixed the duplicate doctor-available alert by recording which availability change each alert was sent for, so the same change cannot notify a patient twice.

Sped up the consultation history load for doctors by returning only summary fields in the list and loading full notes and records when a consultation is opened.

Day 2 — Booking and Reminder Fixes

Fixed the cases that caused patients to leave the booking flow without confirming, for example a slot shown as free after it had been taken, by checking availability again just before checkout.

Made the consultation reminder easier to act on by including the join link in the notification, and adjusted the reminder time based on pilot feedback.

Day 3 — Regression Tests and Release

Added unit and end-to-end tests for every first-round fix so the same issues cannot return unnoticed.

Released the fixes to staging, ran the full suite, and promoted the release to production before the second round.

Day 4 — Second Pilot Round

Supported the second pilot round with the same patients and doctors, monitoring logs, alerts and health checks throughout.

Kept the daily metric export running so the second round's data was collected the same way as the first.

Day 5 — Metric Comparison

Compared median time-to-connect, booking completion rate, uptime and the clarity ratings between the two rounds, and checked the time-to-connect result against the 2-minute target in the proposal.

Shared the comparison with the team as input to the final evaluation report.

Day 6 — Integration and Review

Reviewed the second round with the team and confirmed no must-fix backend issues remained open.

Logged the remaining backend work for the final week: the final release, API and deployment documentation, the evaluation report and the final demo.

Week 9 Deliverables

Fixes for duplicate alerts, slow history loading, stale slots and reminder timing.

Regression tests for all first-round fixes running in CI.

Second release to production before the second pilot round.

Second pilot round supported with the same data collection.

Round-to-round comparison of time-to-connect, booking completion rate, uptime and clarity ratings.

Individual Contribution

This week I fixed the backend issues found in the first pilot round, added regression tests for them, supported the second pilot round, and compared the evaluation metrics across both rounds.

Note: The final release, documentation, evaluation report and final demo are not yet done, Week 9 focused on pilot fixes and the second round. These are planned for the final week per the proposal's iteration plan.
