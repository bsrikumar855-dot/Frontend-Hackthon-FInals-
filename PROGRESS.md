## Build Log

### 2026-07-11 — Prompt 1 (Foundation)
- Project scaffolded: Next.js 14 App Router + TypeScript + Tailwind CSS.
- Full folder structure: `/app`, `/components` (ui/common/layout/crisis/donate/impact), `/lib` (types/utils/constants/data), `/hooks`, `/styles`, `/public/images`.
- Design tokens (colors, border-radius, fonts, shimmer keyframe) locked in `tailwind.config.js`.
- `styles/globals.css`: scrollbar, focus ring, selection, reduced-motion, input reset.
- `lib/utils/index.ts`: `cn`, `formatCurrency`, `formatNumber`, `formatPercentage`, `formatDate`, `calculateProgress`.
- `lib/types/index.ts`: `Crisis` type (spec §7).
- `lib/data/mockData.ts`: 5 fictional Indian crises (2 critical, 1 urgent, 2 ongoing).
- App shell: `ThemeWrapper`, `PageWrapper`, `Navbar` (Tamil wordmark விடியல்), `Footer` (80G/FCRA trust).
- 10 UI primitives: `Button`, `Container`, `Section`, `Heading`, `Text`, `Badge`, `Card`, `Divider`, `Skeleton`, `Spinner`.

---

### 2026-07-11 — Prompt 2 (Business Component Library)

**`/components/crisis/`** — 8 components
| File | Notes |
|---|---|
| `UrgencyBadge.tsx` | Tier → badge variant mapping. No animation (spec rule). |
| `FundProgress.tsx` | INR formatters, progress bar, sm/md size, loading state. |
| `CrisisCard.tsx` | Full-card link, accessible aria-label, hover title colour, loading skeleton. |
| `StatisticCard.tsx` | Key figures with icon. Loading state. |
| `VerifiedOrganization.tsx` | Fund allocation bar chart + trust badge. |
| `TrustPanel.tsx` | Composes VerifiedOrganization + 80G + FCRA micro-cards. |
| `CrisisMeta.tsx` | Location + people affected 2-col grid. Loading state. |
| `CrisisHero.tsx` | Instrument Serif H1 (spec §6). Composes UrgencyBadge + CrisisMeta. |

**`/components/donate/`** — 5 components
| File | Notes |
|---|---|
| `DonationAmountSelector.tsx` | ₹ preset chips (UPI convention per spec §0), numeric input. |
| `DonationProgress.tsx` | 3-step tracker with animated progress bar. |
| `DonationSummary.tsx` | Pre-submit review card with INR total. |
| `PaymentMethodCard.tsx` | `role="radio"`, accessible keyboard nav, UPI listed first. |
| `DonationReceipt.tsx` | UPI-style green checkmark, txn details, 80G notice, impact link. |

**`/components/impact/`** — 6 components
| File | Notes |
|---|---|
| `UpdateCard.tsx` | Optional image, date, title, body. |
| `ImpactTimelineCard.tsx` | Instrument Serif H3, Framer Motion scroll-reveal (0.5s easeOut), reduced-motion safe. |
| `ImpactTimeline.tsx` | List of ImpactTimelineCard, 3-skeleton loading, empathetic empty state. |
| `StoryCard.tsx` | Editorial serif title, image zoom on hover, scroll-reveal. |
| `BeforeAfterCard.tsx` | Side-by-side before/after image pair, Urgent/Trust badge labels. |
| `MilestoneCard.tsx` | Achieved/pending states, scroll-reveal, trust-green treatment. |

**Architecture Notes:**
- All Framer Motion components use `useReducedMotion()` — fall back to opacity-only.
- `PaymentMethodCard` uses native `<button>` with manual `rounded-card` classes (avoids TS polymorphism issues with Card).
- No component fetches data — all receive typed props from the page level.

---

### 2026-07-11 — Prompt 3 (Application Pages)

**Pages Built:**
| Page | Route | Status |
|---|---|---|
| Crisis Feed | `/` | ✅ Complete |
| Crisis Detail | `/crisis/[id]` | ✅ Complete |
| Donate Flow | `/crisis/[id]/donate` | ✅ Complete |
| Impact Timeline | `/crisis/[id]/impact` | ✅ Complete |

**Crisis Feed (`/app/page.tsx`):**
- Hero section with stat pills (critical count, people affected, funds raised).
- Search bar (client-side, filters by title + location).
- Filter tabs: All / Critical / Urgent / Ongoing — with counts.
- Crisis grid sorted critical → urgent → ongoing.
- States: 900ms loading skeletons → success grid / empty state with clear-filters button.

**Crisis Detail (`/app/crisis/[id]/page.tsx`):**
- 700ms loading simulation — resolves from mockData by ID.
- 2-column layout (lg+): main content left, sticky sidebar right.
- Left: CrisisHero, TrustPanel, 2 recent UpdateCards.
- Sidebar: FundProgress card, "Donate Now" + "See Impact" CTAs, StatisticCard (people affected), critical alert banner.
- Related Crises section (2 CrisisCards).
- 404 state with back-to-feed button.

**Donate Flow (`/app/crisis/[id]/donate/page.tsx`):**
- Step 1: DonationAmountSelector (₹100/500/1000/2500 presets), custom input.
- Step 2: DonationSummary preview, PaymentMethodCard (UPI/Card/NetBanking), donor details (name, phone, UPI ID), DonationProgress tracker.
- Step 3: DonationReceipt (green checkmark, txn ID, 80G notice, impact CTA).
- 10% random payment failure simulation → error banner + retry without data loss.
- 1.8s processing spinner on submit.

**Impact Timeline (`/app/crisis/[id]/impact/page.tsx`):**
- Instrument Serif H1 hero ("What your support built").
- 3-col stats row: People Helped, Funds Deployed, Goal Progress.
- 2-column layout: left = ImpactTimeline + StoryCard + BeforeAfterCard; right (sticky) = MilestoneCards + Donate Again CTA.
- All Framer Motion scroll-reveal animations active per spec §12.
- Loading: skeleton StatisticCards + ImpactTimeline loading state.
- 404 state.

**Files Modified:**
- `app/page.tsx` — full Crisis Feed
- `app/crisis/[id]/page.tsx` — full Crisis Detail
- `app/crisis/[id]/donate/page.tsx` — full Donate Flow
- `app/crisis/[id]/impact/page.tsx` — full Impact Timeline
- `.eslintrc.json` — created (suppress unescaped entity warnings)

---

## ⚠️ ACTION REQUIRED — Before running `npm run dev`

### `framer-motion` is not installed yet

Run in terminal:
```
npm install framer-motion
```

This is required before the app will compile. The following components import from `framer-motion`:
- `components/ui/Button.tsx`
- `components/impact/ImpactTimelineCard.tsx`
- `components/impact/StoryCard.tsx`
- `components/impact/MilestoneCard.tsx`

---

## Known Issues
1. **`next/image` remote URLs** — if `imageUrl` values are added to `mockData.ts` pointing to external domains, they must be added to `next.config.mjs` under `images.domains` or `images.remotePatterns`.
2. **ThemeWrapper + PageWrapper nesting** — both apply a wrapping div. The ThemeWrapper can safely be removed from individual pages if root layout already provides base bg/text tokens (optimization for later).
3. **`DonationReceipt` link** — the "See your impact" CTA requires `crisisId` prop to be passed correctly from the page (already done).

## Navigation Status
✅ Crisis Feed → Crisis Detail (via CrisisCard link)
✅ Crisis Detail → Donate (via "Donate Now" CTA)
✅ Crisis Detail → Impact (via "See Impact Updates" CTA)
✅ Donate Step 3 → Impact (via DonationReceipt "See your impact" button)
✅ All pages → Crisis Feed (via Navbar wordmark + back links)

## Ready for Prompt 4
All four application pages are complete and composed entirely from existing components. Navigation is connected. Awaiting approval to proceed to Prompt 4 (Accessibility + Polish pass).

---

### 2026-07-11 - Prompt 4 (Complete UX Polish Pass)

**UX Improvements**
- Home now introduces Vidiyal with a premium mission hero, verified trust message, emergency statistics, primary urgent-relief CTA, and secondary browse CTA.
- Crisis feed now has clearer hierarchy, calmer filter/search controls, stable loading skeletons, stronger empty-state copy, and denser but readable campaign cards.
- Crisis detail now leads with quick facts, crisis summary, verified partner proof, funding progress, fund allocation, donation CTA, and impact CTA in a clear trust-first order.
- Donate flow is UPI-first and more familiar to Indian users: amount feedback, mobile/UPI details, faster confirmation, focused retry state, and clearer receipt-to-impact transition.
- Impact page now acts as the emotional payoff: stronger story hero, statistics, field timeline, milestones, before/after section, and repeat-support CTA.
- Broken encoded icon text was replaced with lucide icons or plain labels across the experience.

**Files Modified**
- `app/page.tsx`
- `app/crisis/[id]/page.tsx`
- `app/crisis/[id]/donate/page.tsx`
- `app/crisis/[id]/impact/page.tsx`
- `components/crisis/CrisisCard.tsx`
- `components/crisis/StatisticCard.tsx`
- `components/crisis/TrustPanel.tsx`
- `components/crisis/UrgencyBadge.tsx`
- `components/crisis/VerifiedOrganization.tsx`
- `components/donate/DonationAmountSelector.tsx`
- `components/donate/DonationProgress.tsx`
- `components/donate/DonationReceipt.tsx`
- `components/donate/PaymentMethodCard.tsx`
- `components/impact/ImpactTimeline.tsx`
- `components/impact/MilestoneCard.tsx`

**Navigation Improvements**
- Home primary CTA routes to the top urgent crisis detail.
- Home secondary CTA scrolls to the verified crisis feed.
- Crisis detail routes clearly to Donate and Impact.
- Donate receipt routes directly to Impact updates.
- Impact page routes back to Crisis detail and forward to Donate again.
- Invalid nested interactive markup was removed from the receipt CTA.

**Accessibility Improvements**
- Added clearer ARIA labels for urgency badges, payment methods, search, loading groups, and donation progress.
- Improved keyboard focus visibility on inputs, filters, links, and retry states.
- Error state in Donate receives focus when payment fails.
- Replaced decorative broken emoji text with accessible lucide icons or hidden decorative icons.
- Stabilized skeleton/card dimensions to reduce layout shift.
- Improved heading hierarchy across Home, Detail, Donate, and Impact.

**Responsive Review**
- 375px: single-column layouts, full-width CTAs, wrapped filters, no intentional horizontal overflow.
- 768px: two-column feed cards and comfortable form spacing.
- 1024px: detail/impact sidebars become sticky and remain scannable.
- 1440px: hero/feed/detail layouts retain constrained content width and balanced whitespace.

**Known Issues**
1. Payment remains a mock flow with a simulated random failure; no real payment gateway is connected by design.
2. Impact images are optional in mock data, so before/after placeholders are used when no image URL exists.
3. Browser-based visual regression testing was not added; responsive review was performed through code/layout inspection and build verification.

**Build Verification**
- `npm run build` passes with no warnings.

## Ready for Prompt 5
Prompt 4 polish is complete. The full journey now reads as: Understand -> Trust -> Act -> See Impact.

---

### 2026-07-11 - Prompt 5 (Premium Visual Polish)

**Visual Improvements**
- Refined shared `Card` elevation with softer layered shadows, lighter borders, and a subtle lift on hover.
- Refined `Button` treatments with more premium shadows, calmer tactile hover scale, and stronger focus consistency.
- Fixed the Vidiyal Tamil wordmark rendering in Navbar and Footer using JSX entities, then polished shell copy and header trust signal.
- Home hero received stronger visual rhythm, corrected section spacing, more premium CTA styling, and calmer mission copy.
- Crisis Detail received subtler panel styling, stronger CTA hierarchy, warmer trust copy, and improved section naming.
- Donate flow received softer trust-panel styling, more reassuring donor copy, and clearer step language.
- Impact page received a more editorial hero, gentler storytelling copy, stronger repeat-support card styling, and improved milestone rhythm.
- Funding progress now uses a restrained ongoing-to-trust gradient and better assistive labeling.
- Before/After placeholders now feel intentional rather than empty, with improved spacing and a directional cue.

**Motion Improvements**
- Added a single `.fade-up-soft` utility for subtle hero/content entrance.
- Reduced button hover scale from 1.02 to 1.015 for a quieter premium feel.
- Timeline reveal motion was tightened from 20px to 16px travel with a shorter 0.45s duration.
- Skeleton shimmer was softened and marked decorative where appropriate.
- Existing reduced-motion override continues to minimize animations for users who prefer less motion.

**Copy Improvements**
- Replaced transactional phrasing with calmer, hope-forward language across Home, Donate, Receipt, and Impact.
- Loading labels now use "Preparing verified..." language instead of generic loading copy.
- Donation failure copy now reassures users that no amount was deducted in the demo and that retry is safe.
- Receipt copy now emphasizes that support is already part of the response and points naturally to impact updates.
- Impact page copy now frames updates as proof of care rather than a progress dashboard.

**Files Modified**
- `styles/globals.css`
- `app/page.tsx`
- `app/crisis/[id]/page.tsx`
- `app/crisis/[id]/donate/page.tsx`
- `app/crisis/[id]/impact/page.tsx`
- `components/layout/Navbar.tsx`
- `components/layout/Footer.tsx`
- `components/ui/Card.tsx`
- `components/ui/Button.tsx`
- `components/ui/Skeleton.tsx`
- `components/crisis/FundProgress.tsx`
- `components/donate/DonationReceipt.tsx`
- `components/impact/ImpactTimeline.tsx`
- `components/impact/ImpactTimelineCard.tsx`
- `components/impact/BeforeAfterCard.tsx`

**Build Verification**
- `npm run build` passes with no warnings.

## Ready for Prompt 6
The visual polish pass is complete. The app now feels more cohesive, calmer, and more premium without adding features, dependencies, or architecture changes.
