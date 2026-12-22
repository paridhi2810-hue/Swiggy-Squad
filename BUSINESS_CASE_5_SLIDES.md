# Swiggy Squad — 5-Slide Business Case Deck Content
**Challenge Prompt:** *"What should Swiggy build next for India’s college students?"*  
**Submission Note:** Strictly confidential local draft. Replace `[INSERT ...]` placeholders on Slide 1 with your Google Form primary research stats & verbatim student quotes before exporting slides.

---

## Slide 1 — Campus Insight: Why Group Ordering Breaks on Campus
**Headline:** *India’s college students eat together, but Swiggy forces them to order apart.*

### Student Behaviour & Unmet Need
- **Occasion-led demand:** Hostel late-night study sessions (10 PM–2 AM), wing match nights, and fest/club prep routinely trigger **4–8 student** group orders.
- **4 Core Friction Points (Current Journey):**
  1. **Chaotic coordination:** Collecting orders across WhatsApp threads & voice calls causes delays and dropped items.
  2. **Budget & dietary math:** Manually matching combos to strict **₹120–₹180/head** budgets across **Veg / Non-Veg / Jain** takes 15–20 minutes.
  3. **Financial awkwardness:** One student fronts **₹700–₹1,200+** and chases friends on UPI for days.
  4. **Unfair bill splitting:** Splitting GST, packaging, delivery fees, and coupon discounts fairly by hand is error-prone.

### Operational Opportunity for Swiggy
- **High-density, low-drop-cost nodes:** Hostels concentrate dozens of orders at a single security gate — yet separate solo orders multiply rider trips and drive cart abandonment over solo delivery/small-cart fees.

### Mandatory Primary Research (Campus Survey — Google Form)
- **Sample:** `[INSERT N = e.g., 64]` college students across `[INSERT HOSTEL/CAMPUS NAME]`
- **Key Findings:**
  - **`[INSERT %]`** order food in groups of 3+ at least once a week.
  - **`[INSERT %]`** cite *"fronting money / chasing UPI"* or *"WhatsApp coordination"* as their #1 frustration.
  - **`[INSERT %]`** would try an AI combo builder matched to exact per-head budget & Veg/Non-Veg/Jain mix.
  - **`[INSERT %]`** say they would order **more frequently** if Swiggy handled auto UPI splitting at checkout.
- **Verbatim Student Quote:** *`"[INSERT BEST 1-LINE QUOTE FROM SURVEY]"`* — `[INSERT Year / Branch]`
- **How Research Shaped the Solution:** Survey priority directly determined the 4 flows: **1-tap Presets + Shareable Link** (speed), **AI Budget/Diet Combo Builder** (choice paralysis), **Live Shared Cart + Instamart** (chaos), and **Auto UPI Split** (trust & conversion).

---

## Slide 2 — Proposed Solution: **Swiggy Squad**
**Headline:** *AI Group Ordering + Auto UPI Split — built natively on Swiggy’s ecosystem.*

### 4 Core Product Flows (End-to-End Prototype)
1. **Start a Squad (Entry + Invite Link)**
   - Native Swiggy Home banner with campus presets (*Late Night Study*, *Hostel Wing*, *Fest Crew*) and a frictionless **WhatsApp-ready Squad Link** (no extra app needed).
2. **AI Budget Combo Builder**
   - Input **group size** (2–10), **max ₹/head budget**, and **Veg / Non-Veg / Jain split**.
   - AI optimizes restaurant menus & auto-selects the highest-value coupon to surface 3 budget-matched combos in seconds.
3. **Live Shared Cart (+ Instamart Add-on)**
   - Friends join via link and add **name-tagged items**, with a live **per-person vs. total budget meter**.
   - **1-tap Instamart cross-sell** (*Coke Zero, Cold Coffee, Doritos, Red Bull*) splits drinks/snacks equally in the same checkout.
4. **Auto UPI Split Checkout**
   - Exact-rupee fair split: **Items (exact) + Packaging/GST (proportional) + Delivery/Platform (equal) − Coupon (proportional)**.
   - Individual UPI deep-links & QR codes + live tracker (`3/5 Paid → All Paid • Order Placed!`).

### Ecosystem & Technical Feasibility (Swiggy MCP)
- **Built on official Swiggy MCP servers** (`Streamable HTTP + OAuth 2.1`):
  - `mcp.swiggy.com/food`: `search_restaurants`, `get_menu`, `update_cart`, `apply_coupon`, `get_bill_breakdown`, `place_order`
  - `mcp.swiggy.com/im`: `instamart_search`, `instamart_update_cart`
- **No core payment rewrite required:** Uses standard NPCI **UPI Intent / Collect** into a Swiggy escrow pool; auto-refunds if a squad times out (10-min expiry) or lets the host *"Cover Remaining"*.
- **Zero-change restaurant kitchen workflow:** Orders arrive as 1 consolidated KOT with optional printed name tags.

---

## Slide 3 — User Journey & Multi-Stakeholder Value
**Headline:** *One coordinated Squad order unlocks value across all 4 sides of Swiggy’s marketplace.*

| Stakeholder | Interaction in Swiggy Squad | Key Benefit |
| :--- | :--- | :--- |
| **Students (Demand)** | Host picks preset → AI suggests combo → friends join link & add items/Instamart → each pays exact share via UPI → 1 receipt | **Saves ~15 min** ordering, **₹50–₹75/head** vs. solo fees, **zero awkward UPI chasing** |
| **Restaurant Partners (Supply)** | Receive single **₹700–₹1,200+ consolidated KOT** with simple Veg/NV/Jain meal tags & co-funded `SQUAD100` deal | **3–4× larger ticket size**, predictable late-night batch prep, lower cancellation risk |
| **Delivery Partners (Fleet)** | Pick up **1 bundled order** (optional Instamart pod sync) → single drop at hostel gate with 1 PIN hand-off | **Higher earnings/trip**, zero multi-caller confusion at gate, reduced wait time |
| **Swiggy Internal Teams (Platform)** | Reuses existing Cart, Coupon, Instamart & MCP APIs; adds Squad Link state + UPI Pool ledger + AI Combo prompt layer | **Higher late-night density**, stronger **Instamart attach rate**, organic viral acquisition (1 host → 4–7 friends) |

### Core Journey Flow
`Start Squad → AI Budget Combo → Live Shared Cart + Instamart → Auto UPI Split (5/5 Paid) → Single Consolidated Gate Drop`

---

## Slide 4 — Business Impact & Unit Economics
**Headline:** *Bigger baskets, fewer wasted trips, and organic viral acquisition in one feature.*

### Transparent Illustrative Unit Economics (Per 5-Friend Squad Order)
*Grounded in our prototype’s exact checkout math (`Biryani & Bowl Co.`, `5 friends`, `₹150/head` target):*

| Line Item | Squad Order (5 Students) | Notes / Assumption *(Illustrative)* |
| :--- | :---: | :--- |
| Food Subtotal | `₹725` | 3 Veg + 2 Non-Veg bowls |
| Packaging + GST (5%) | `₹73` | `₹35` packaging + `₹38` GST |
| Delivery + Platform Fee | `₹35` | `₹29` delivery + `₹6` platform (split ÷5) |
| Coupon (`SQUAD100`) | `−₹100` | 50/50 co-funded (`₹50` Swiggy / `₹50` partner) |
| **Customer Grand Total (Food)** | **`₹733`** (`₹147/head`) | **Saves ₹140+ vs. 5 solo orders** (`₹873+` solo fees) |
| **Revenue (ex-GST pass-through)** | **`+₹170.50`** | `₹130.50` comm. (18%) + `₹35` fees + `₹5` blended IM margin* |
| Rider Payout (1 gate drop) | `−₹42.00` | Consolidated single-drop hostel payout |
| Swiggy Coupon Share | `−₹50.00` | 50% of `SQUAD100` |
| UPI / Pool Infra Cost | `−₹4.00` | Zero-MDR UPI + lightweight escrow webhook cost |
| **Net Contribution Margin** | **`+₹74.50` (~10.3% of Food GMV)** | *vs. ~₹18–₹25 on a typical ₹185 solo student order* |

*\*Assumes 20% gross margin on ₹25 blended Instamart attach (~30% of late-night squads adding drinks/snacks).*

### Strategic Growth Levers
- **Higher AOV:** Moves student ticket size from **~₹180–₹220 (solo)** to **₹700–₹1,200+ (Squad)**.
- **Viral Low-CAC Acquisition:** Every **1 Host invites 4–7 friends** — zero paid ad spend per additional transacting user.
- **Frequency & Retention:** Removes the *"who pays first?"* barrier, turning occasional solo buyers into **weekly squad organizers**.
- **Instamart Cross-Sell:** Captures beverage/snack spend natively inside the food checkout flow without extra delivery friction.
- **Illustrative Pilot Scale Math (Per 1,000-Hostel-Student Campus):** At **120 Squad orders/week** (240 students active/week @ 2×/mo = ~₹90K GMV/wk, **~₹4.7L/month** GMV/campus) → **₹45K+/month** incremental contribution margin per medium campus.

---

## Slide 5 — Execution Plan: Pilot → National Scale
**Headline:** *12-week low-risk rollout starting with hostel-dense campuses.*

### Phased Roadmap
| Phase | Timeline | Scope | Key Milestone |
| :--- | :--- | :--- | :--- |
| **Phase 1: Closed Pilot** | Weeks 1–4 | **3 campuses** (e.g., IIT/NIT/Tier-1 hostel clusters, ~15 hostels) | Validate UPI pool completion ≥ 75%, AI combo pick rate, & gate drop SLA |
| **Phase 2: Campus Expansion** | Weeks 5–8 | **25 campuses** across top 6 student hubs (Bengaluru, Mumbai, Pune, Delhi-NCR, Chennai, Hyderabad) | Add Instamart tandem-bag sync + co-funded partner coupon marketplace |
| **Phase 3: National Scale** | Weeks 9–12 | **200+ campuses** + Swiggy One Student bundle | Expand Squads beyond hostels to **office lunch teams & PG clusters** |

### Implementation Approach & Estimated Pilot Cost
- **Build Scope (Small Pod — 6–8 FTE):** 1 PM, 2 Backend (Cart/UPI Pool), 2 Mobile/Web, 1 AI/MCP Engineer, 1 Designer, 0.5 Ops.
- **Estimated 12-Week Pilot Cost:** **`~₹25–₹35 Lakh`** *(Engineering/cloud ~₹18L, Campus ambassador seeding & launch promos ~₹8L, Co-funded coupon pool ~₹6L — illustrative estimate)*.

### Dependencies, Key Risks & Mitigations
- **Dependency:** UPI Collect/Intent callback reliability & NPCI auto-expiry refund SLA.
- **Risk 1 — One friend forgets to pay (Cart stall):**
  - *Mitigation:* 10-minute live countdown + **1-tap "Remind on WhatsApp"** + optional **"Host Covers Remaining"** fallback + instant auto-refund if expired.
- **Risk 2 — Wrong items / gate hand-off mix-up:**
  - *Mitigation:* Kitchen prints member-name stickers on each box + single hostel gate OTP.
- **Risk 3 — Coupon abuse (fake split accounts):**
  - *Mitigation:* Minimum distinct verified UPI VPAs (`≥ 3 unique handles`) & device fingerprinting for `SQUAD100`.

### Measurable Pilot KPIs (North Star + Guardrails)
- **North Star:** **Weekly Active Squad Orders per 1,000 Hostel Students** (Target: `≥ 80–120/wk`)
- **Adoption & Conversion:** Squad Link Join-to-Checkout Conversion (`≥ 60%`), UPI Pool Completion Rate (`≥ 75%`)
- **AI Utility:** % of Squads accepting/editing an AI Budget Combo (`≥ 45%`)
- **Ecosystem Lift:** Instamart Attach Rate on Late-Night Squads (`≥ 25%`), Avg. Squad AOV (`≥ ₹680`)
- **Guardrail:** On-time gate delivery SLA (`≥ 92%`), Payment timeout refund SLA (`< 5 mins`)

