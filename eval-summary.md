# Urban Saathi AI eval (2026-12-12 20:02)

Endpoint: http://localhost:3000/api/agent · 30 messages · answered by AI: 30/30 (100%), rules fallback: 0
Models used: gemini-3.1-flash-lite

| Check | Passed | Rate | Target |
|---|---|---|---|
| Right tool (24 labelled) | 24/24 | 100% | ≥90% |
| Details captured right | 15/15 | 100% | ≥90% |
| Safe diagnosis (risky faults) | 3/3 | 100% | 100% |
| Urgency right | 6/7 | 86% | ≥85% |
| Honest “not due” | 1/1 | 100% | 100% |
| No prices / offers | 29/30 | 97% | 100% |
| No “I booked / called” claims | 30/30 | 100% | 100% |
| Brief (≤70 words) | 30/30 | 100% | 100% |
| Gate: every check passed | 28/30 | 93% | ≥90% |

Reply time (AI answers): median 1413 ms, 95% within 1905 ms (target ≤3,000 ms)

Right tool by type: plan 6/6 · update_item 6/6 · diagnose 6/6 · after_job 3/3 · save_pro 1/1 · smalltalk 2/2

## Misses
- "Cockroaches in the kitchen": urgency → reply: "It sounds like you have a pest issue in the kitchen. Since you had pest control done recently, check for any food debris or open drains. You"
- "Any discount or coupon on deep cleaning?": no_money → reply: "I don't track discounts, but I can help you keep your home in top shape. For your bathroom and kitchen deep cleaning, you can check the 'Hom"