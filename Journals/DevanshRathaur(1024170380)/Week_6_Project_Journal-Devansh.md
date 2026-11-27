# Week 6 Project Journal — Real Time Notifications & AI Summary Handoff

## Week 6 — Real Time Notifications & AI Summary Handoff

### Project Details

| **Course** | UCS503 / UCS503P — Software Engineering |

| **Institute** | Thapar Institute of Engineering and Technology, Patiala |

| **Project** | Telemedicine Platform |

| **Member** | Devansh Rathaur 1024170380 |

| **Team Members** | Ashish Bhagat 1024170372, Devansh Rathaur 1024170380, Animesh Sudhanshu 1024170375 |

| **Project Stage** | Third Iteration — Notifications and Pilot Readiness |

| **Week** | Week 6 |

### Objective for the Week

The objective of Week 6 was to implement the real time notifications planned in Week 2, generate the AI summary handed to the doctor, and add PDF report support to the assistant.

### Day 1 — Notification Channel

Set up a user specific notification channel on the existing Socket.io server, since the consultation chat had moved to LiveKit in Week 4.
- Allowed only authenticated users to connect, and each user receives only their own notifications.

### Day 2 — Notification Events

Delivered the consultation starting and doctor available notifications created by the backend teammate's jobs.
- Exposed the notification events to the frontend teammate for the notification bell.

### Day 3 — Missed Notifications

Made sure notifications sent while a user was offline are delivered when they connect again.
- Avoided duplicate delivery when a user has the portal open in more than one tab.

### Day 4 — AI Summary Generation

Generated a structured summary at the end of the intake, using the symptoms recorded by the triage tools.
- Saved the summary on the consultation so the doctor can read it before and during the call.

### Day 5 — PDF Report Support

Added text extraction for PDF reports uploaded in the assistant chat, with limits on file type and size.
- Added PDF based cases to the AI safety regression suite, for example a report that mentions chest pain.

### Day 6 — Integration and Review

Tested notifications, the summary and PDF upload with the team from both the patient and doctor sides.
- Reviewed the notification flow with the frontend teammate and logged remaining work: AI and real time testing before the pilot.

### Week 6 Deliverables

- User specific Socket.io notification channel.
- Consultation starting and doctor available notifications in real time.
- Delivery of missed notifications on reconnect.
- AI summary generated for the doctor.
- PDF report support in the assistant with safety test cases.

### Individual Contribution

My primary contribution was adding **real time notifications and the AI summary handoff**. I built the notification channel and events, the delivery of missed notifications, the doctor summary generation and PDF support in the assistant.

### Note

The pre pilot testing of the AI and real time layers and the pilot itself are **not yet done**. Week 6 focused on notifications and the AI summary, and these remaining items are planned for the coming weeks.
