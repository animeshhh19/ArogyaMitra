Week 6 Project Journal — ArogyaMitra: AI-Assisted Real-Time Telemedicine Consultation Platform

Week 6 — Real-Time Notifications, Doctor Summary View and Feedback (Part 1: Frontend and Patient/Doctor Portal)

| Field | Details |
|---|---|
| Course | UCS503 / UCS503P — Software Engineering |
| Institute | Thapar Institute of Engineering and Technology, Patiala |
| Project | ArogyaMitra: An AI-Assisted Real-Time Telemedicine Consultation Platform |
| Member | Animesh Sudhanshu — 1024170375 |
| Team Members | Animesh Sudhanshu — 1024170375, Ashish Bhagat — 1024170372, Devansh Rathaur — 1024170380 |
| My Part | Part 1 — Frontend and Patient/Doctor Portal |
| Project Stage | Third Iteration — Notifications and Pilot Readiness |
| Week | Week 6 of 13 |

Objective for the Week

The objective of Week 6 was to move the consultation alerts from polling to real-time notifications, show the AI assistant's summary to the doctor, add the clarity feedback screen, and deploy the frontend to production.

Day 1 — Real-Time Notifications

Replaced the polling-based consultation alerts from Week 4 with the real-time notification events provided by the real-time teammate.

Added a notification bell with an unread count and a list of recent notifications, which marks them as read when opened.

Day 2 — Doctor Availability Alerts

Added a notify-me button on the cards of fully booked doctors, so a patient can ask to be alerted when that doctor opens new slots.

Made the doctor-available notification open the doctor's booking page directly, so the patient can book in one step.

Day 3 — AI Summary for the Doctor

Built a summary panel that shows the doctor the AI assistant's structured summary, for example main symptoms, duration and any attached reports, before and during the consultation.

Added a small indicator in the doctor's appointment queue showing which patients have completed the assistant before their consultation.

Day 4 — Feedback Screen

Built the post-consultation feedback screen with a 1 to 5 clarity rating and an optional comment, shown to the patient once a consultation is completed.

Added a prompt on the consultation history page for completed consultations that have not been rated yet.

Day 5 — Production Deployment

Set up the production site on Netlify with its own environment variables, pointing to the production backend and using the production Clerk keys.

Checked that the role-aware redirects, the Stripe return pages and the video room all work on the production domain.

Day 6 — Integration and Review

Did a joint test with the team across the reminder notification, the doctor-available alert, the doctor viewing the AI summary, and the feedback screen after a completed consultation.

Logged the remaining frontend work: end-to-end UI tests, performance on low-end devices, accessibility and pilot onboarding pages.

Week 6 Deliverables

Real-time notifications with a notification bell and unread count.

Notify-me button and direct booking from doctor-available alerts.

AI summary panel for the doctor and assistant indicator in the queue.

Post-consultation clarity feedback screen.

Frontend deployed to production on Netlify.

Individual Contribution

This week I extended Part 1 with real-time notifications, the doctor's view of the AI summary, the clarity feedback screen and the production deployment of the frontend.

Note: End-to-end UI tests, low-end device tuning, accessibility and the pilot are not yet done, Week 6 focused on notifications, the summary view and feedback. These are planned for the coming weeks per the proposal's iteration plan.
