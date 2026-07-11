# Vidiyal — Prompt-by-Prompt Build Guide

How to use this: copy ONE prompt at a time into your VS Code agent. Wait for it to finish and verify the result before moving to the next prompt. Don't skip ahead — each prompt builds on the last.

Every prompt ends with the same instruction: **update `PROGRESS.md`**. This creates a running build log so you always know what's done, what's left, and why a decision was made — useful for your own sanity at 3am and for your final presentation.

Before Prompt 1, paste `Vidiyal-Spec.md` into your agent's context (or keep it open in the workspace) so every prompt below can reference it.

---

## PROMPT 0.5 — Guardrail (paste this FIRST, before Prompt 0)

This isn't a build step — it's a standing instruction that governs every
prompt after it. Paste it once at the start of your session.

```
You are building against a locked spec (Vidiyal-Spec.md, attached/pasted
above). For the rest of this session:

1. Do not add any screen, feature, color, font, or dependency that isn't
   named in the spec, even if it seems like a good idea or an obvious
   improvement. If you think something is missing, flag it to me in your
   response instead of adding it silently.
2. If a prompt I give you conflicts with the spec, tell me the conflict
   before proceeding — don't silently follow the spec or silently follow
   my new instruction. Point out the mismatch and ask which one wins.
3. Use section 11 (Design Inspiration) only for layout rhythm, spacing,
   and motion pacing — never copy specific brand elements, logos, or
   copy from the referenced sites.
4. Every prompt I give you will end with an instruction to update
   PROGRESS.md. Always do this as the last step, even if I forget to
   remind you.

Confirm you understand before I give you the first build prompt.
```

Wait for confirmation, then move to Prompt 0.

---

## PROMPT 0 — Project Setup

```
Set up a new Next.js 14+ project (App Router, TypeScript) with Tailwind CSS
already configured. Use this folder structure:

/app
  /page.tsx
  /crisis/[id]/page.tsx
  /crisis/[id]/donate/page.tsx
  /crisis/[id]/impact/page.tsx
/components
/lib
/styles

Do not build any UI yet — just scaffold the project, confirm it runs on
localhost, and confirm Tailwind is working with a simple test element on
the homepage.

Then create a file called PROGRESS.md at the project root. Add a "## Build Log"
heading, and under it log today's date and: "Project scaffolded — Next.js
App Router + TypeScript + Tailwind. Folder structure created per spec."
```

---

## PROMPT 1 — Design Tokens *(v2 — revised after design research review, see spec section 6)*

```
Using the design tokens below (v2, from our locked spec section 6), update
tailwind.config.js. Do not invent additional colors or change the values.
If you already ran a v1 version of this prompt, treat this as a correction
— replace the old color values with these:

colors: {
  urgent:  '#E11D48',
  warning: '#F59E0B',
  ongoing: '#0EA5E9',
  trust:   '#10B981',
  bg:      '#FAFAFA',
  surface: '#FFFFFF',
  text:    '#18181B',
  muted:   '#71717A',
}
fontFamily: {
  sans:  ['Inter', 'system-ui', 'sans-serif'],
  serif: ['Instrument Serif', 'Georgia', 'serif'],
}
borderRadius: { card: '1rem', pill: '9999px' }

Type scale: H1 32/40, H2 24/32, Body 16/24, Caption 13/18.
Add Inter (all UI/body text) AND Instrument Serif (accent only) via
next/font/google in the root layout. Instrument Serif is used ONLY for
the H1 on the Crisis Detail hero and Impact Timeline headline — every
other heading and all body text stays Inter (font-sans). Primary CTA
buttons use rounded-pill; cards/panels use rounded-card.

Then append to PROGRESS.md under "## Build Log": today's date and
"Design tokens updated to v2 (Tailwind-aligned palette + Instrument Serif
accent) per spec section 6. No other deviations."
```

---

## PROMPT 2 — Data Model & Mock Data

```
Create /lib/types.ts with this exact TypeScript type:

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

Then create /lib/mockData.ts with an array of exactly 5 realistic Crisis
objects, one for each urgency tier variety (at least 2 critical, 1 urgent,
2 ongoing), each with 2-3 updates in their updates array. Use plausible
but clearly fictional org names and locations (do not use real ongoing
disaster names).

Then append to PROGRESS.md: "Data model + 5 mock crises added in /lib.
No backend — static data only, per MVP scope."
```

---

## PROMPT 3 — Core Components (no pages yet)

```
Build these components in /components, styled with Tailwind using only
the tokens from tailwind.config.js (no arbitrary hex values):

1. UrgencyBadge.tsx — takes a urgencyTier prop, renders a small pill badge
   using the correct token color (urgent/warning/ongoing). No pulsing or
   flashing animation — calm, not alarming, per spec.

2. CrisisCard.tsx — takes a Crisis object, renders title, location,
   UrgencyBadge, a short summary (truncate to ~2 lines), and a funding
   progress bar (fundRaised / fundGoal).

3. TrustPanel.tsx — takes verifiedOrg, renders org name, a "Verified" badge
   using the trust color token, verified date, and the fundAllocation
   breakdown as a simple horizontal bar or list with percentages.

Do not build page layouts yet — just the components in isolation. Use
placeholder/dummy data from mockData.ts to sanity check they render.

Then append to PROGRESS.md: "Core components built: UrgencyBadge,
CrisisCard, TrustPanel. Verified against mock data."
```

---

## PROMPT 4 — Crisis Feed Page (with states)

```
Build /app/page.tsx (Crisis Feed) using CrisisCard from /components,
mapped over the crises in mockData.ts, sorted by urgency (critical first).

Implement these states explicitly:
- Loading: skeleton cards (3-4 gray pulse placeholders) shown briefly
  before data "loads" (simulate with a short setTimeout or loading state)
- Empty: if the crisis array is empty, show a centered message
  "No active crises right now" with simple icon/illustration
- Success: the grid/list of CrisisCards

Make it responsive: single column on mobile, 2-3 column grid on desktop.
Ensure each CrisisCard is a link to /crisis/[id].

Then append to PROGRESS.md: "Crisis Feed page complete with
loading/empty/success states. Responsive grid confirmed at mobile + desktop
breakpoints."
```

---

## PROMPT 5 — Crisis Detail Page

```
Build /app/crisis/[id]/page.tsx. Look up the crisis from mockData.ts by
id (404/"Crisis not found" state if no match). Layout:

- Hero section: title, location, UrgencyBadge, summary, peopleAffected
- TrustPanel component (from Prompt 3)
- Funding progress bar (reuse or extract from CrisisCard)
- Two clear CTAs: "Donate Now" (links to /crisis/[id]/donate) and
  "See Impact Updates" (links to /crisis/[id]/impact)

Add a loading skeleton state for the hero + text blocks while data
resolves. Add an error state for an invalid id.

Then append to PROGRESS.md: "Crisis Detail page complete — hero, TrustPanel,
CTAs to donate + impact. Error state handles invalid IDs."
```

---

## PROMPT 6 — Donate Flow

```
Build /app/crisis/[id]/donate/page.tsx as a 3-step flow, all on one page
using local component state (no routing between steps):

Step 1: Amount selection — preset buttons (e.g. ₹100/₹500/₹1000/₹2500) plus a
custom amount input. Follow UPI-app visual conventions (large tappable amount
chips, rupee symbol prominent) per spec section 0 — this should feel familiar
to an Indian user, not like a generic Western card-form checkout.
Step 2: Mock payment form — name, phone number (UPI-style, not just email),
and a UPI ID style input (fake/non-functional, no real payment processing).
Add a button loading spinner on submit.
Step 3: Confirmation screen — thank you message, donation summary, a green
checkmark success state (familiar UPI confirmation pattern), and a button
"See your impact" linking to /crisis/[id]/impact.

Add an error state: if the mock "payment" (simulate a 10% random failure)
fails, show "Payment failed, try again" and let the user retry without
losing their entered data.

Keep this flow fast and minimal — no unnecessary animation here, per spec
(conversion-critical screen, not the emotional one).

Then append to PROGRESS.md: "Donate flow complete — 3-step single-page flow,
mock payment with simulated failure state. Kept motion minimal per spec
guidance (donate = fast, not decorative)."
```

---

## PROMPT 7 — Impact Timeline Page

```
Build /app/crisis/[id]/impact/page.tsx. Render the crisis's `updates` array
as a vertical timeline of cards (date, title, body, optional image), using
ImpactTimelineCard.tsx in /components (create this component now).

Add a simple scroll-reveal effect: each timeline card fades/slides in as it
enters the viewport (use Intersection Observer or Framer Motion — pick one
and keep it lightweight, no heavy scroll-jacking libraries).

States: if updates array is empty, show "No updates yet — check back soon."
Add a loading skeleton timeline.

This is the emotional, storytelling screen — motion here is appropriate.

Then append to PROGRESS.md: "Impact Timeline complete — scroll-reveal
storytelling cards via [Intersection Observer / Framer Motion — note which
one was used]. This is the one screen we intentionally added motion to."
```

---

## PROMPT 8 — Accessibility Pass

```
Do an accessibility pass across all 4 pages built so far:
- Confirm color contrast meets WCAG AA for all text on colored backgrounds
  (especially UrgencyBadge and TrustPanel)
- Add proper alt text to all images (use descriptive placeholders where
  mock data lacks real images)
- Confirm all interactive elements (buttons, links, form inputs) have
  visible focus states
- Confirm form inputs in the Donate flow have associated labels
- Confirm heading hierarchy (h1 → h2 → h3) is logical on each page, not
  skipped or reused arbitrarily

Fix anything that fails. List what was checked and what was fixed.

Then append to PROGRESS.md: "Accessibility pass complete. Fixed: [list].
Confirmed: contrast, alt text, focus states, form labels, heading hierarchy."
```

---

## PROMPT 9 — Responsive + Polish Pass

```
Go through all 4 pages on mobile (375px), tablet (768px), and desktop
(1280px) widths. Fix any layout breakage, overflow, or cramped spacing.
Confirm the Donate flow's step buttons are easily tappable on mobile
(min 44px touch targets).

Do not add any new features here — this is a polish-only pass.

Then append to PROGRESS.md: "Responsive pass complete across mobile/tablet/
desktop. Polish-only, no new features added — holding scope per spec."
```

---

## PROMPT 10 — Pre-Deploy Check

```
Run through the MVP feature checklist from the spec (section 4) and confirm
each item is implemented:
- Crisis feed with urgency-tier badges
- Crisis detail page with trust panel
- Donate flow (3 steps)
- Post-donation impact update
- Fully responsive
- Basic accessibility

Flag anything missing or incomplete. Do NOT start building stretch
features yet even if there's time left — confirm MVP is solid first.

Then append to PROGRESS.md: "Pre-deploy check complete. MVP checklist:
[status of each item]. Ready for deployment: [yes/no + why]."
```

---

## After Prompt 10

Deploy to Vercel, then only if time remains, return to spec section 4's
"Stretch" list and repeat this same prompt-by-prompt pattern for one
stretch feature at a time — never batch multiple stretch features into
one prompt, for the same reason as everything above: one reviewable change
at a time keeps you in control of what the agent actually did.
