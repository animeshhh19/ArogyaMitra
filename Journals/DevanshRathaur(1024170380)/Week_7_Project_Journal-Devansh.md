# Week 7 Project Journal — AI Safety Testing & Real Time Reliability

## Week 7 — AI Safety Testing & Real Time Reliability

### Project Details

| **Course** | UCS503 / UCS503P — Software Engineering |

| **Institute** | Thapar Institute of Engineering and Technology, Patiala |

| **Project** | Telemedicine Platform |

| **Member** | Devansh Rathaur 1024170380 |

| **Team Members** | Ashish Bhagat 1024170372, Devansh Rathaur 1024170380, Animesh Sudhanshu 1024170375 |

| **Project Stage** | Third Iteration — Testing and Pilot Readiness |

| **Week** | Week 7 |

### Objective for the Week

The objective of Week 7 was to make the AI assistant and the real time layer ready for the pilot, by widening the safety tests, handling failures and checking the TTC measurement.

### Day 1 — Wider Safety Suite

Added more emergency prompts to the regression suite, for example paraphrases, spelling mistakes and Hinglish descriptions of symptoms.
- Made the CI pipeline report the AI safety accuracy as a percentage, which is one of the proposal's evaluation metrics.

### Day 2 — Out of Scope and Misuse Tests

Added tests where the patient asks for a diagnosis or a prescription, and checked that the assistant always declines and points to the doctor.
- Added tests where the patient tries to make the assistant ignore its instructions, and fixed the cases that got through.

### Day 3 — AI Failure Handling

Added timeouts and a clear fallback message when the Gemini API is slow or unavailable.
- Made sure the emergency override still works even when the Gemini API fails, since it does not depend on the model reply.

### Day 4 — Video Reliability

Tested LiveKit calls on slow and unstable networks, including switching between Wi-Fi and mobile data.
- Added an audio only fallback when the video quality drops too much, with the frontend teammate.

### Day 5 — TTC Verification

Compared the server side TTC values with times recorded by hand during test consultations.
- Fixed a case where a quick rejoin was counted as a new connection, which would have changed the TTC.

### Day 6 — Integration and Review

Ran the full end to end suite with the team, including the AI safety suite, and fixed the failures in the real time and AI layers.
- Went through the pilot readiness checklist and logged remaining work: monitoring the AI and real time layers during the pilot.

### Week 7 Deliverables

- Wider AI safety suite with the safety accuracy reported in CI.
- Tests for diagnosis requests and instruction override attempts.
- Gemini timeout and fallback with the emergency override kept working.
- Video tested on poor networks with an audio only fallback.
- Verified TTC measurement with the rejoin case fixed.

### Individual Contribution

My primary contribution was making the **AI and real time layers ready for the pilot**. I widened the safety suite, added misuse tests, handled Gemini failures, tested video on poor networks and verified the TTC measurement.

### Note

The pilot with test users and the fixes from it are **not yet done**. Week 7 focused on testing and pilot readiness, and these remaining items are planned for the coming weeks.
