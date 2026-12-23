# LeadPulse Revenue Intelligence — Interactive PPT Master Plan & Notes

> **Status:** Collecting requirements & screenshots (NO code edits until user says *"ab bana"*).

---

## 0. Key Design & Quality Feedback Noted
- Previous draft of **Slide 3** had overlapping text (`AI Business Growth Platform` colliding with `The Real Confusion`), cramped controls, and weak visual balance.
- **Freedom to elevate:** We do NOT need to rigidly copy the old reference slides—we should design a **world-class, investor/client-grade animated presentation** in our own strong visual system, matching the real LeadPulse portal aesthetic (clean white/violet/emerald, sharp typography, dark navy header/accents).
- **Special visual requested:** An **animated Roadmap / Data Flow Map** with glowing **"current running" (animated electricity/pulse lines)** showing how Meta Ads → Landing Page (UTM) → Razorpay → LeadPulse → AI Call / AI WhatsApp → Recovery → Revenue works end-to-end.

---

## 1. Captured Live Portal Screenshots (`public/portal/`)

| # | Asset Path | Portal URL | Screen / Feature | Key Live Metrics Visible |
|---|------------|------------|------------------|--------------------------|
| 1 | `public/portal/01-login.jpg` | `/login` | Enterprise RBAC Login Gateway | TLS 1.3, RBAC Verified, Strict Scope Isolation, Zero Data Leak |
| 2 | `public/portal/02-select-company.jpg` | `/select-company` | Multi-Company Selector | 3 Workspaces (`Vastu Shikhar`, `GlobalInch`, `Mango Tree Technology`) + `All Companies Combined`; ₹50,18,211 Synced Revenue, 7,438 Leads, 1.27x ROAS |
| 3 | `public/portal/03-select-category.jpg` | `/select-category?company=globalinch` | Category Workspace Selector | Inside `GlobalInch`: `Vastu Wheel Report` (₹26,40,037, 1,782 Journeys, Live Synced), `Palmistry`, `All GlobalInch Categories` |
| 4 | `public/portal/04-dashboard-unified.jpg` | `/dashboard?company=globalinch` | All Unified Overview (Meta + Razorpay Merged) | Gross Captured Revenue `₹4,02,740` (Net `₹3,91,951`), Meta Ad Spend `₹2,52,261` (`1.60x ROAS`), Customer Conversion `85.8%` (`224/261`), AI Telemate Queue `37 Leads` (`₹55,463` Pool), Revenue Performance daily chart, Checkout Conversion Funnel (`261 → 224 paid`, `176` first-attempt, `48` self-recovered, `18` upgrades) |
| 5 | `public/portal/05-meta-ads-top.jpg` | `/dashboard/meta-video-ads?company=globalinch` | Meta Ads Intelligence (Top) | Spend `₹2,52,261` (19 Campaigns, 659 Rows), Attributed Rev `₹2,53,933` (`1.01x Direct / 1.6x Store`), 9,820 Clicks (`1.98% CTR`, `₹25.69 CPC`, `₹508 CPM`), 130 Paid (`₹1,940 CPA`, 31 Failed), Meta Ad Funnel (`4,96,103 → 130`) |
| 6 | `public/portal/06-meta-ads-placements.jpg` | `/dashboard/meta-video-ads?company=globalinch` | Meta Ads Placements & Video Creatives | Placement breakdown (FB Reels `₹89.3k`, IG Reels `₹60.6k`, IG Feed `₹48.6k`, FB Feed `₹39.9k`, IG Stories `₹9.6k`, Aud Net `₹7.5k`), Video Hook & Retention (`4,55,196` plays → `6.8%` 25% → `64.2%` hold → `21.6%` completion), Campaign ROAS table (Export `.xlsx`) |
| 7 | `public/portal/07-razorpay-top.jpg` | `/dashboard/razorpay-settlements?company=globalinch` | Razorpay Financial Gateway (Top) | Gross Captured `₹4,02,753` (`274` Captured / `367` Orders), Net Bank Settlement `₹3,91,963` (`97.3%`), Gateway Fee + GST `₹10,790` (`2.68% TDR`), Auth Rate `71.4%` (`110` Failed / `384` Attempts), Settlement Waterfall |
| 8 | `public/portal/08-razorpay-ledger.jpg` | `/dashboard/razorpay-settlements?company=globalinch` | Razorpay Rail Mix, Declines & Ledger | UPI `73%` (`₹373.4k`), Card `95%` (`₹29.4k`), Wallet/Netbanking; Top Decline Diagnostics (722 timeout, 121 bank declined, 44 temp issue, 35 insufficient funds); Live filterable transaction ledger (`Export .xlsx`) |
| 9 | `public/portal/09-analytics-overview.jpg` | `/dashboard/analytics` | Analytics & Growth Intelligence | Meta Spend `₹2,52,261`, Gross Rev `₹4,02,740`, Blended ROAS `1.60x`, Net Profit After Ads `₹1,64,986` (`41.0%` Margin, `₹1,126` CPA), Winner Campaign, Top Video, Best Upsell, AI Recovery Pool |
| 10 | `public/portal/10-analytics-campaigns-roas.jpg` | `/dashboard/analytics` | Campaigns Spend vs Revenue & ROAS Quadrant | Side-by-side Campaign bar chart + ROAS Efficiency Bubble Matrix (`1.0x` breakeven line) |
| 11 | `public/portal/11-analytics-funnels-demographics.jpg` | `/dashboard/analytics` | Landing Funnels & Vastu Demographics | `/fb4` `₹3,15,092` (`83.7%`), `/sales` `₹97,736` (`97.3%`), `/qr_direct` `100%`, Report Language donut, Property Type & Top Entrances |
| 12 | `public/portal/12-analytics-dayparting-failures.jpg` | `/dashboard/analytics` | Dayparting (IST) & Top Failure Reasons | Peak Day `Mon (₹86k)`, Peak Hours `12:00 IST (₹51,366)`, `13:00 IST`, `11:00 IST`; Optimal AI Voice Window `10:00–20:00 IST`; Payment Method donut & exact Razorpay decline reasons |
| 13 | `public/portal/13-lead-management-table.jpg` | `/dashboard/lead-management` | Lead Management & Journey Explorer | `261` Unique Lead Journeys (`1 Row = 1 Lead`), `224` Paid, `37` Failed Recovery Queue (`₹55,463` Pool), `48` Rescued + `18` Upgrades; filters, hide ₹1 tests, `+ Add Parameter`, Sync, Export |
| 14 | `public/portal/14-journey-360-drawer.jpg` | `/dashboard/lead-management?journey=...` | Customer Journey 360° Slide-Over Drawer | Complete customer header, phone/email/order/pay IDs, KPI cards, Tabs (`Overview & Timeline`, `Meta Ads Intelligence`, `AI Telemate Recovery`, `Raw Payload JSON`), WhatsApp/Email logs, Offer & Upgrade Flow |

---

## 2. Core Product Story & Concepts to Present

### A. Multi-Company & Multi-Category Enterprise Architecture
- Big companies own multiple sub-brands/companies — normally scattered across separate tools.
- LeadPulse puts **multiple companies inside ONE RBAC-secured portal** (`/select-company`) plus an **All Companies Combined** master view.
- Inside each company, users pick isolated **Categories / Funnels** (`/select-category?company=...`) so every vertical has clean, isolated telemetry.

### B. Unified Live Dashboard (Meta Ads + Razorpay Merged)
- Single source of truth combining **Meta Ad Spend** + **Razorpay Gross/Net Captured Revenue**.
- Shows real-time **ROAS**, **Conversion %**, **Daily Trends**, and **Checkout Conversion Funnel**.

### C. AI Telemate Queue & 24×7 Automated Recovery Engine (HERO STORY)
- Captures **3 types of leads**:
  1. **Direct Paid** (completed)
  2. **Failed Payment** (declined/timed out in Razorpay)
  3. **Form-Filled Drop-off (Abandoned)** — customer only fills form and exits without paying or failing!
- **Real-time 3:00 AM scenario:** Even at 3 AM, if a payment fails:
  1. **AI Calling Agent** immediately calls the customer: *"Sir, aapki payment fail ho gayi hai, kya main link share kar du?"*
  2. Customer says *Yes* → instantly sends **payment link on WhatsApp** and collects payment.
  3. If customer **declines on call** → **AI WhatsApp Agent** follows up on WhatsApp, asks their issue/objection, resolves it, and recovers the payment.
  4. **Every call, transcript, audio, sentiment, score, WhatsApp reply & payment update syncs back automatically into Lead Management.**

### D. Meta Ads Intelligence & UTM Video-to-Revenue Attribution
- Every customer carries **UTM parameters** from the Meta video ad → landing page → Razorpay order notes.
- Tracks exact **Campaign → Ad Set → Video Creative → Placement** performance down to **verified Razorpay revenue & ROAS** (not just estimated Pixel counts).
- Highlights winning videos, hook retention, and unprofitable ads immediately.

### E. Razorpay Financial Gateway & Analytics Intelligence
- Full **Gross → Fee → 18% GST → Net Bank Settlement** waterfall & reconciliation.
- Payment rail success rates (UPI vs Card vs Wallet vs Netbanking) & exact bank decline diagnostics.
- Day-of-week & 24-hour IST peak buyer windows for ad bidding and AI call scheduling.

### F. Lead Management & Journey Explorer (1 Row = 1 Customer Complete 360° Lifecycle)
**Exact 31 Tracked Columns per Customer Row:**
1. Customer Profile
2. Phone Number
3. Email Address
4. Landing Funnel
5. Report Language
6. Product Plan
7. Upgrade Taken
8. Failed Attempts
9. Final Status
10. Captured Revenue
11. Net Settlement
12. Payment Method
13. Razorpay Order ID
14. Razorpay Payment ID
15. Failure Reason
16. AI Telemate Status
17. AI Calls
18. AI Duration
19. AI Call Outcome
20. AI Recovery
21. AI Sentiment
22. AI Score & Bucket
23. AI Summary & Audio
24. AI Next Action
25. Meta Campaign
26. Meta Ad Set
27. Meta Ad & Creative
28. Placement
29. Attribution / Ad Spend Day
30. Property & Direction
31. Last Activity (IST) / Journey 360

Clicking any row opens the **Journey 360° Drawer** (Overview & Timeline, Meta Ads Intelligence, AI Telemate Recovery, Raw Payload JSON).

---

## 3. Pending Sections (Waiting for User)
- [ ] **Automation Hub** screenshots & explanation
- [ ] Any remaining modules / slides / final CTA details
- [ ] User confirmation: *"ab bana"* before starting final PPT code & animations
