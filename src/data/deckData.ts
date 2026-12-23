export interface SlideMetaV2 {
  id: number;
  title: string;
  shortTitle: string;
  tag: string;
  presenterQuestion: string;
  presenterQuestionEn?: string;
  talkingPoint: string;
}

/**
 * Ordered by Human Buyer Psychology:
 * Identity -> Pain -> Contrast -> AHA Map -> AI Magic -> Hard Proof -> Scale -> Depth -> Low-Risk Close
 */
export const DECK_META_V2: SlideMetaV2[] = [
  {
    id: 1,
    title: "LeadPulse — 10x Growth ka AI Engine",
    shortTitle: "Identity",
    tag: "Hook",
    presenterQuestion:
      "\"Sir, agar main aapse puchu ki aaj kitna Ad Spend hua, kitna bank mein aaya aur kitna loss hua — kitne seconds lagenge batane mein?\"",
    presenterQuestionEn:
      "\"If I ask you right now how much you spent on ads today, how much settled in the bank, and where money leaked — how long would it take to answer?\"",
    talkingPoint:
      "Introduce Ayurrishi Global AI & LeadPulse as one unified AI Revenue OS replacing 10+ tools.",
  },
  {
    id: 2,
    title: "5 Leaks Silently Draining Revenue",
    shortTitle: "The Pain",
    tag: "PAS",
    presenterQuestion:
      "\"In 5 mein se kaunsi problem aaj aapke business mein sabse zyada paisa leak kar rahi hai?\"",
    presenterQuestionEn:
      "\"Out of these five blind spots, which one is currently leaking the most revenue in your business?\"",
    talkingPoint:
      "Pause & listen. Let the buyer self-identify their #1 pain before you pitch any feature.",
  },
  {
    id: 3,
    title: "Before vs After LeadPulse",
    shortTitle: "Contrast",
    tag: "Desire",
    presenterQuestion:
      "\"Aaj aapki team Left side (8 scattered tools) pe kaam kar rahi hai ya Right side (1 AI OS) pe?\"",
    presenterQuestionEn:
      "\"Is your team operating on the left side (fragmented tools) or the right side (one unified AI OS) today?\"",
    talkingPoint:
      "Create emotional contrast between stressed manual tracking and calm automated clarity.",
  },
  {
    id: 4,
    title: "Complete Closed-Loop Enterprise Tree",
    shortTitle: "Live Tree",
    tag: "AHA Map",
    presenterQuestion:
      "\"Dekhiye kaise Meta, Razorpay, 3 WhatsApp channels, Zoom, Sales Sheets aur CEO AI ek hi loop mein connected hain.\"",
    presenterQuestionEn:
      "\"Here is how Meta Ads, Razorpay, all 3 WhatsApp channels, Zoom, Sales Google Sheets, and the Executive AI run in one closed loop.\"",
    talkingPoint:
      "Trace left → right AND highlight the green feedback bus updating LeadPulse Brain in real time.",
  },
  {
    id: 5,
    title: "3:00 AM AI Recovery Tree",
    shortTitle: "3 AM AI",
    tag: "Magic #1",
    presenterQuestion:
      "\"Raat ke 3 baje UPI fail ho ya form drop ho — aapki team soti hai ya AI call karke link bhejta hai?\"",
    presenterQuestionEn:
      "\"When a UPI checkout fails at 3:00 AM, does your team wait until morning — or does AI call and recover it instantly?\"",
    talkingPoint:
      "Walk YES (WA payment link) vs NO (WA objection AI) vs AI Exhausted (Sales Team Google Sheet).",
  },
  {
    id: 6,
    title: "Automation Hub & CEO WhatsApp AI",
    shortTitle: "CEO AI",
    tag: "Magic #2",
    presenterQuestion:
      "\"Loss dikhe toh 5 managers ko call karna better hai, ya seedha WhatsApp AI se puchna 'Loss kyun hua?'\"",
    presenterQuestionEn:
      "\"When revenue dips, would you rather chase five managers — or ask your WhatsApp AI for the exact root cause in seconds?\"",
    talkingPoint:
      "Daily 9 AM briefing + Signed A4 PDF + live root-cause analyst in the founder's pocket.",
  },
  {
    id: 7,
    title: "Unified Command Center",
    shortTitle: "Dashboard",
    tag: "Proof #1",
    presenterQuestion:
      "\"Meta alag aur Razorpay alag kholna band — asli net profit ek screen pe kaisa lagega?\"",
    talkingPoint:
      "Show Gross ₹4.02L vs Net ₹3.91L, 1.60x true ROAS, and live checkout conversion funnel.",
  },
  {
    id: 8,
    title: "Exact Video-to-Bank ROAS Attribution",
    shortTitle: "Video ROAS",
    tag: "Proof #2",
    presenterQuestion:
      "\"Kya aap exact bata sakte hain kaunsa Meta video 2.45x ROAS de raha hai aur kaunsa ₹4,945 jala raha hai?\"",
    talkingPoint:
      "UTM travels into Razorpay order notes — pause losing videos immediately and scale winners.",
  },
  {
    id: 9,
    title: "Razorpay Waterfall & Funnel Health",
    shortTitle: "Finance",
    tag: "Proof #3",
    presenterQuestion:
      "\"Kisi landing page pe 96% conversion hai aur kisi pe 71% — kya exact page-wise failure dikhta hai?\"",
    talkingPoint:
      "Gross → MDR Fee → 18% GST → Net Settlement (97.3%) + instant leaky landing page alerts.",
  },
  {
    id: 10,
    title: "Multi-Company & Category Portal",
    shortTitle: "Multi-Brand",
    tag: "Scale",
    presenterQuestion:
      "\"Multiple brands aur funnels ko ek login mein isolated dekhte hain ya alag dashboards mein?\"",
    talkingPoint:
      "1 RBAC Login → 3 Companies → Isolated Categories → ₹50.18L consolidated Master View.",
  },
  {
    id: 11,
    title: "31-Column Journey 360° & Old Data Revival",
    shortTitle: "Journey 360°",
    tag: "Depth",
    presenterQuestion:
      "\"Aapka 2 saal purana dead database kitne lakh/crore ka hidden revenue hai?\"",
    talkingPoint:
      "1 Row = 1 Customer across 5 pillars + bulk AI Voice/WA campaigns on dormant leads.",
  },
  {
    id: 12,
    title: "Team War Room · 7-Day Launch · Pilot",
    shortTitle: "Launch",
    tag: "Close",
    presenterQuestion:
      "\"Is Monday start karein — kya next Monday 9 AM pe aap pehla live AI Revenue Briefing chahte hain?\"",
    talkingPoint:
      "Show live drawing on dashboard for team huddles + low-risk 30-day pilot on 1 funnel.",
  },
];
