# Vidiyal — Product Spec
**Problem Statement 3: Designing Hope During Emergencies**
Solo build · Next.js + React + Tailwind CSS · 48-hour hackathon

---

## 1. Problem Statement (recap)

During emergencies, people want to help but face three blockers:
1. **Unclear urgency** — they don't understand the situation fast enough to act.
2. **Trust doubt** — they can't tell genuine campaigns from scams.
3. **Overwhelm** — too much information, no clear next step.

**Our answer:** a donation platform where every screen answers one of three questions —
*"What's happening?" → "Can I trust this?" → "What happens after I give?"*

**Name:** Vidiyal (விடியல்) — Tamil for "dawn/daybreak." The metaphor: darkness of crisis giving way to a new day. Maps directly onto the journey — urgency (night) → trust (twilight) → act (sunrise) → renewal (day). Use this line in the presentation deck opener.

---

## 0. Indian Design Context (judged by an Indian audience — design for it, don't bolt it on)

This is about **UX familiarity and visual register**, not literal cultural motifs (no clichés, no stock temple/flag imagery — keep it tasteful per spec's restraint principle).

- **Payment UX familiarity:** India's dominant mental model for digital payments is UPI (Google Pay/PhonePe/Paytm style) — large amount buttons, a UPI ID or phone-number-style input, a clean confirmation screen with a green checkmark. Model the Donate flow's visual rhythm on this instead of a generic Western card-form checkout — it'll feel instantly familiar to judges and users alike.
- **Trust signals that land locally:** "Verified" badges, org registration/PAN-style reference numbers, and government-scheme-style progress bars (like how India Post/Digital India services show status) read as more credible to an Indian audience than a generic "verified" tick alone.
- **Color register:** keep the locked token palette (section 6) as-is — it already reads as warm and trustworthy — but if a secondary accent is needed, saffron/marigold-adjacent warm tones (not the primary palette) are a safe, non-clichéd nod rather than anything overtly flag-coded.
- **Tone:** warm, community-oriented copy ("Let's help together" over "Your donation matters") — collectivist framing tends to land better than individualist Western nonprofit copy ("You alone can change a life").
- **Script:** keep UI in English for the hackathon build (full Tamil localization is out of scope for 48 hours — see stretch goals), but use "Vidiyal" as the wordmark/logotype in Tamil script in the header/hero, with the English tagline underneath. This alone signals intentionality without needing a translation pass.

---

## 2. Personas

| | Persona A: "The Quick Responder" | Persona B: "The Careful Verifier" |
|---|---|---|
| Who | Sees a crisis on social media, wants to help *now* | Wants to help, but has been burned by fake campaigns before |
| Goal | Donate in under 60 seconds | Verify legitimacy before giving a rupee |
| Frustration | Too many steps, unclear where money goes | No proof of verification, no updates after donating |
| Needs from us | One-tap donate, minimal form | Verification badges, transparent fund breakdown, proof of impact |
| Design implication | Speed-optimized primary flow | Trust signals visible *before* the ask for money |

*(Two personas is enough for 48 hrs — don't over-invest here.)*

---

## 3. User Journey Map (core flow)

```
DISCOVER → UNDERSTAND → TRUST → ACT → STAY CONNECTED
```

| Stage | Screen | User question answered | Emotion target |
|---|---|---|---|
| Discover | Crisis Feed / Home | "What's happening right now?" | Alert, not panicked |
| Understand | Crisis Detail | "How bad is it, who's affected, who's helping?" | Informed |
| Trust | Verification / Org Profile | "Is this real? Where does my money go?" | Confident |
| Act | Donate Flow | "How do I help, quickly?" | Empowered |
| Stay Connected | Impact Timeline / Updates | "What happened because of my donation?" | Emotionally rewarded, likely to return |

This 5-stage map **is your sitemap.** Don't add screens outside it unless they serve one of these 5 questions.

---

## 4. Feature List — MVP vs Stretch (lock this before coding)

**MVP (must ship, build first):**
- Crisis feed with urgency-tier badges (Critical / Urgent / Ongoing)
- Crisis detail page (situation summary, location, people affected, funds raised vs goal)
- Trust panel: verification badge, org info, fund allocation breakdown (e.g. "80% direct aid, 20% logistics")
- Donate flow: amount selection → payment mock → confirmation (3 steps max)
- Post-donation impact update (timeline or before/after cards) — ties back to PS1's storytelling idea
- Fully responsive, accessible (contrast, focus states, screen-reader labels)

**Stretch (only if MVP is done with time to spare):**
- Live donor counter / progress bar animation
- Map view of crisis locations
- "Follow this cause" for ongoing updates
- Dark mode
- Multi-language toggle (accessibility angle)

**Explicitly out of scope:** user auth/login system, real payment integration, admin/org dashboard, multi-campaign comparison tools. If your agent suggests these, decline — not in spec.

---

## 5. Screens & States (your build checklist)

For each screen, define **Empty / Loading / Error / Success** states — this is what makes it feel real to judges and gives your coding agent exact instructions instead of guessing.

| Screen | Loading | Empty | Error | Success/Default |
|---|---|---|---|---|
| Crisis Feed | Skeleton cards | "No active crises right now" + illustration | "Couldn't load feed, retry" | List of crisis cards, sorted by urgency |
| Crisis Detail | Skeleton hero + text blocks | — | "Crisis not found" | Full detail with trust panel |
| Donate Flow | Button spinner on submit | — | "Payment failed, try again" | Confirmation screen with receipt |
| Impact Timeline | Skeleton timeline | "No updates yet — check back soon" | "Couldn't load updates" | Chronological story cards (photo + text) |

---

## 6. Design Tokens (lock before high-fidelity screens)

Define these first so every screen you or your agent builds is visually consistent from screen 1.

*(v2 — tightened to align with Tailwind's default palette, so the agent can use standard classes like `bg-rose-600` directly instead of custom hex lookups. Values are functionally the same as v1, just cheaper to implement correctly.)*

```js
// tailwind.config.js — design tokens
colors: {
  urgent:    '#E11D48', // rose-600 — critical crisis badge
  warning:   '#F59E0B', // amber-500 — urgent tier (use black text on this bg, not white)
  ongoing:   '#0EA5E9', // sky-500 — ongoing tier / primary action color
  trust:     '#10B981', // emerald-500 — verification / success states
  bg:        '#FAFAFA', // zinc-50
  surface:   '#FFFFFF',
  text:      '#18181B', // zinc-900
  muted:     '#71717A', // zinc-500
},
fontFamily: {
  sans:  ['Inter', 'system-ui', 'sans-serif'],   // all UI, body, data
  serif: ['Instrument Serif', 'Georgia', 'serif'], // storytelling headlines ONLY — see below
},
borderRadius: {
  card: '1rem',
  pill: '9999px', // primary CTAs — soft, tactile touch targets
},
```

**Type scale:** H1 32/40, H2 24/32, Body 16/24, Caption 13/18 — pick one scale and don't deviate.

**One accent font rule:** use `font-serif` (Instrument Serif) ONLY for the H1 on the Crisis Detail hero and Impact Timeline headline — everywhere else stays `font-sans` (Inter). This is the single typographic flourish we're allowing; it costs one Google Fonts import and adds real editorial warmth without touching the utility screens (feed, donate flow) that need to stay fast and scannable.

**Button shape rule:** primary CTAs (Donate Now, Confirm) use `rounded-pill`; cards and panels use `rounded-card`. Don't mix.

**Rule for emotional-but-not-panicked urgency:** use color + iconography (⚠ badge) for urgency, never flashing/pulsing animations or aggressive copy like "ACT NOW!!" — calm confidence, not alarm.

---

## 7. Data Model (mock data shape — build against this, no backend needed)

```ts
type Crisis = {
  id: string;
  title: string;
  location: string;
  urgencyTier: 'critical' | 'urgent' | 'ongoing';
  summary: string;
  peopleAffected: number;
  fundGoal: number;
  fundRaised: number;
  verifiedOrg: {
    name: string;
    verifiedDate: string;
    fundAllocation: { label: string; percent: number }[];
  };
  updates: {
    date: string;
    title: string;
    body: string;
    imageUrl?: string;
  }[];
};
```

Put this in `/lib/mockData.ts` as a static array of 4–5 crises. This lets you build every screen without waiting on any API.

---

## 8. Suggested Project Structure (for your coding agent)

```
/app
  /page.tsx                 → Crisis Feed
  /crisis/[id]/page.tsx     → Crisis Detail
  /crisis/[id]/donate/page.tsx → Donate Flow
  /crisis/[id]/impact/page.tsx → Impact Timeline
/components
  CrisisCard.tsx
  UrgencyBadge.tsx
  TrustPanel.tsx
  DonateForm.tsx
  ImpactTimelineCard.tsx
/lib
  mockData.ts
  types.ts
/styles
  globals.css
```

Feed this structure + the data model + the screen/state table directly to your VS Code agent as its instructions — it removes ambiguity and keeps output consistent across sessions.

---

## 9. 48-Hour Build Timeline

| Hours | Task |
|---|---|
| 0–2 | Lock this spec, personas, journey map (no code yet) |
| 2–4 | Low-fi wireframes (paper or Figma) for all 4 screens × states |
| 4–6 | Design tokens finalized in Tailwind config, mock data written |
| 6–20 | Build MVP screens with agent, using spec as source of truth |
| 20–24 | Polish: transitions, accessibility pass, responsive check |
| 24–30 | Sleep / buffer |
| 30–36 | Stretch features if ahead of schedule |
| 36–40 | Deploy (Vercel), Figma high-fidelity screens for submission |
| 40–44 | Interactive prototype links, screenshots, write-up |
| 44–47 | Build presentation deck |
| 47–48 | Buffer / submit |

---

## 10. Presentation Structure (for the deliverable deck)

1. Problem (30 sec) — the 3 blockers
2. Persona + journey map (1 min)
3. Key design decisions tied to "Key Areas to Explore" from the brief (1–2 min)
4. Live demo (2 min) — walk the 5-stage flow
5. What's next / stretch goals not built (30 sec)

---

## 11. Design Inspiration (reference, not to be copied directly)

Use these for layout rhythm, motion restraint, and information hierarchy — not for feature ambition. Most award-winning agency work (WebGL, 3D, custom cursors) is out of scope for a solo 48-hour build; the patterns below are the realistic, extractable parts.

| Source | What to take from it |
|---|---|
| [Awwwards — NonProfit Websites collection](https://www.awwwards.com/awwwards/collections/nonprofit-websites/) | Layout rhythm and typography pairing across 36 curated nonprofit/crisis sites (Red Cross, UNICEF Australia, Greenpeace, "The Aid Map") |
| [Awwwards — Storytelling collection](https://www.awwwards.com/awwwards/collections/storytelling/) | Scroll-reveal pacing for the Impact Timeline screen |
| **charity: water** (charitywater.org) | Trust-first hierarchy — proof of impact placed visually close to the donation ask, not buried in an About page. Also their "pyramid" info density: top-level pages stay light, subpages carry more detail. This is the direct model for our Trust Panel + Crisis Feed vs Crisis Detail split. |
| **Doctors Without Borders / MSF** (msf.org) | Modular story templates for field updates so new "crisis" content stays visually consistent; donation CTAs embedded contextually within the story rather than as interruptions — informs how our Donate CTA sits inside Crisis Detail rather than as a popup |
| **Scrollytelling pattern** (general — NYT "Snow Fall" style) | Scroll-triggered progressive reveal for narrative/timeline content. Use lightly (Intersection Observer or Framer Motion) — reserve for the Impact Timeline only, per spec's "urgency without panic" rule; keep Donate flow static and fast |

**Design principle drawn from research:** nonprofits that convert well lead with outcomes/impact before the ask, and frame urgency as hope-forward rather than guilt-forward. Applies directly to Crisis Feed copy and UrgencyBadge tone — factual and calm, not alarmist.

---

## 12. Motion Spec (keep this short — don't let it become its own doc)

| Element | Animation | Duration/Easing | Trigger | Reduced Motion |
|---|---|---|---|---|
| Named pattern | Purpose / where | Trigger | Duration & Easing | Motion |
|---|---|---|---|---|
| UrgencyBadge | none | — | — | — (static by design, per spec) |
| Trust Reveal | CrisisCard (feed), TrustPanel content | mount / scroll into view | 0.3–0.4s, ease-out | opacity 0→1 + y: 12px→0, stagger 50ms between cards |
| Impact Reveal | Impact Timeline cards | scroll into view (Intersection Observer) | 0.5s, ease-out | opacity + y: 20px→0, stagger 100ms |
| Impact Counter | fund-raised numbers, "people helped" stats | scroll into view | 1.2s, ease-out | number increments from 0 to target — do this only where a real number exists, not decorative |
| Tactile Hover | primary buttons only | hover/press | 0.15s | scale 1 → 1.02 on hover, 0.98 on press — subtle, not springy |
| Skeleton Shimmer | loading states (feed, detail, timeline) | during data fetch | continuous, linear | low-contrast left-to-right gradient sweep |
| Donate flow steps | instant/none | — | — | — (conversion screen stays static, per spec) |

Rule: respect `prefers-reduced-motion` — fall back to opacity-only fades everywhere above, and skip the Impact Counter increment (show the final number directly).

**Explicitly out of scope (rejected after reviewing broader design research):** WebGL/3D globes or particle backgrounds, video hero backgrounds, scroll-jacked/pinned sections, biometric or one-tap wallet checkout, a dark-mode ops dashboard, drag-and-drop Kanban, confetti/gamification. These are valid patterns for funded SaaS/NGO products with dedicated design + motion engineers — not for a solo 48-hour build. If a research doc or agent suggests any of these, decline and point back to this line.

---

## 13. Crisis UX Principles (cheap to build, high judging value)

- **3-second rule:** a first-time visitor on Crisis Detail must understand *what's happening, how urgent it is, and what to do next* within 3 seconds — keep the hero lean, don't bury the CTA.
- **Progressive disclosure:** secondary info (full fund breakdown detail, org history) sits behind a "Read more" toggle, not inline by default — keeps the primary viewport scannable per the overwhelm problem in the brief.
- **Empathetic, specific error/empty states:** never a generic "Something went wrong." Use plain, specific language — e.g. "Updates delayed — next check-in expected within 24 hours" instead of a blank error. This one costs nothing extra to build (it's just copy) and directly answers the brief's "build trust and confidence during uncertainty" ask.

---

**How to use this doc:** Treat every section above as locked once written. If you're tempted to add a screen, a color, or a feature mid-build, check it against this spec first — if it's not here, it's out of scope for this hackathon.
