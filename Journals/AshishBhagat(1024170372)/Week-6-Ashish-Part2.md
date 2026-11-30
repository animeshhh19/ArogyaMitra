Week 6 Project Journal — ArogyaMitra: AI-Assisted Real-Time Telemedicine Consultation Platform

Week 6 — Notifications, AI Summary Handoff and Production Setup (Part 2: Backend, Database and Auth)

| Field | Details |
|---|---|
| Course | UCS503 / UCS503P — Software Engineering |
| Institute | Thapar Institute of Engineering and Technology, Patiala |
| Project | ArogyaMitra: An AI-Assisted Real-Time Telemedicine Consultation Platform |
| Member | Ashish Bhagat — 1024170372 |
| Team Members | Animesh Sudhanshu — 1024170375, Ashish Bhagat — 1024170372, Devansh Rathaur — 1024170380 |
| My Part | Part 2 — Backend, Database and Auth |
| Project Stage | Third Iteration — Notifications and Pilot Readiness |
| Week | Week 6 of 13 |

Objective for the Week

The objective of Week 6 was to add the backend support for real-time notifications, hand the AI assistant's summary over to the doctor, collect the data needed for the remaining evaluation metrics, and set up a production environment separate from staging.

Day 1 — Notification Model and Reminder Job

Added a Notification model storing the recipient, type, related consultation or doctor, read status and creation time, along with endpoints to list notifications and mark them as read.

Added a scheduled job that creates a consultation-starting notification for both the patient and the doctor shortly before the booked hour begins, for example ten minutes before the slot.

Day 2 — Doctor Availability Alerts

Built a notify-me endpoint so a patient can ask to be alerted when a fully booked doctor opens new slots.

Triggered the doctor-available notification whenever an approved doctor adds availability, and handed both notification types to the real-time teammate's delivery channel.

Day 3 — AI Summary Handoff and Data Retention

Built the endpoint that gives the booked doctor the structured summary prepared by the AI assistant for that consultation, using the same participant check as the room access endpoint.

Added a retention rule so raw assistant conversations expire a fixed period after the consultation is completed, while the summary stays on the consultation record, in line with the privacy risk noted in the proposal.

Day 4 — Feedback and Booking Funnel Data

Added a feedback endpoint so a patient can submit the 1 to 5 clarity rating once a consultation is completed, allowed only once per consultation.

Recorded a booking-started event when a patient opens the booking flow, so the booking completion rate can be measured as started bookings against confirmed appointments, and added both to the admin analytics endpoints.

Day 5 — Production Environment

Created a separate production MongoDB Atlas cluster and a production service on Render, with their own environment variables, Clerk keys and Stripe keys.

Extended the GitHub Actions pipeline so a release is promoted from staging to production only after tests pass and a manual approval step.

Day 6 — Integration and Review

Did a joint test with the team across the reminder notification, the doctor-available alert, the doctor viewing the AI summary in the consultation room, and the feedback rating after completing a consultation.

Added unit tests for the reminder job, the notify-me flow and the feedback endpoint, and logged the remaining backend work: end-to-end tests, load testing and monitoring before the pilot.

Week 6 Deliverables

Notification model, endpoints and consultation reminder job.

Doctor-available alerts through the notify-me flow.

AI summary handoff endpoint and retention rule for raw assistant conversations.

Clarity feedback endpoint and booking-started events added to analytics.

Separate production environment with a gated promotion step in the CI/CD pipeline.

Individual Contribution

This week I added the backend side of the notification feature, connected the AI assistant's summary to the doctor's view of the consultation, added the data needed for the clarity and booking completion metrics, and set up a production environment for the pilot.

Note: End-to-end testing, load testing, monitoring and the pilot are not yet done, Week 6 focused on notifications, the AI summary handoff and production setup. These are planned for the coming weeks per the proposal's iteration plan.
