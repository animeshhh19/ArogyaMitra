# Week 8 Project Journal — Pilot Run & AI and Real Time Monitoring

## Week 8 — Pilot Run & AI and Real Time Monitoring

### Project Details

| **Course** | UCS503 / UCS503P — Software Engineering |

| **Institute** | Thapar Institute of Engineering and Technology, Patiala |

| **Project** | Telemedicine Platform |

| **Member** | Devansh Rathaur 1024170380 |

| **Team Members** | Ashish Bhagat 1024170372, Devansh Rathaur 1024170380, Animesh Sudhanshu 1024170375 |

| **Project Stage** | Pilot Validation — Round 1 |

| **Week** | Week 8 |

### Objective for the Week

The objective of Week 8 was to run the first round of the pilot with the team and monitor the AI assistant, video consultations, notifications and TTC during real use.

### Day 1 — Production Readiness

Set up the production LiveKit project and Gemini API keys, and checked usage limits for the pilot period.
- Ran the AI safety suite against the production setup before the pilot started.

### Day 2 — Pilot Onboarding

Helped pilot users try the AI assistant during the onboarding session, and explained that it does not diagnose or prescribe.
- Checked that every doctor could see the summary prepared by the assistant for their patients.

### Day 3 — Monitoring Consultations

Monitored LiveKit room logs, connection drops and TTC during the first pilot consultations.
- Fixed a notification that was not delivered after a user's phone went to sleep, by checking for missed notifications when the page becomes active again.

### Day 4 — Monitoring the AI Assistant

Reviewed assistant usage, quota hits and any emergency responses during the pilot, with personal details hidden.
- Added new symptom descriptions seen in the pilot to the regression suite.

### Day 5 — Issue Log

Collected issues in the AI and real time layers, for example long assistant replies on slow networks and unclear summaries for vague symptoms.
- Prioritised them with the team into must fix before the second round and later improvements.

### Day 6 — Integration and Review

Reviewed the first round with the team, including TTC, AI safety accuracy, notifications and the clarity ratings.
- Logged remaining work: fixes from the first round and the second pilot round.

### Week 8 Deliverables

- Production LiveKit and Gemini setup checked before the pilot.
- AI assistant and summary supported during onboarding.
- Monitoring of video, TTC and notifications in the first round.
- Pilot symptom descriptions added to the safety suite.
- Prioritised issue log for the AI and real time layers.

### Individual Contribution

My primary contribution was **running and monitoring the AI and real time layers in the pilot**. I prepared production LiveKit and Gemini, supported users with the assistant, monitored consultations and notifications, and logged the issues found.

### Note

The fixes from the first round and the second pilot round are **not yet done**. Week 8 focused on the first round of the pilot, and these remaining items are planned for the coming weeks.
