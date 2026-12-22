# Swiggy Squad — 80–85 Second Video Walkthrough Script
**Goal:** Showcase **Problem–Solution Fit**, **full 4-screen User Journey**, **Feasibility**, and **live Swiggy MCP Usage** cleanly in one smooth screen recording.

### Pre-Recording Setup (10 Seconds Before Hit Record)
1. Ensure local dev server is running (`http://127.0.0.1:5173`).
2. Keep browser zoomed at `100%` (1440×900 or 1920×1080 looks sharpest) so **both the Swiggy mobile frame (left)** and **Swiggy MCP Live Trace panel (right)** are clearly visible side-by-side.
3. Click **Reset** in the top presenter bar so you start cleanly on **Screen 1: Start Squad** with the initial `search_restaurants` MCP log visible.

---

## Step-by-Step Narration + Click Script

### `0:00 – 0:12` | Hook & Problem-Solution Fit *(Screen 1: Home)*
- **Action:** Hover over the **Swiggy Squad** orange hero banner. Briefly click **Invite Link**, wait 1 sec to show the shareable WhatsApp link modal, then close it.
- **Voiceover:**
  > *"Every night across Indian college campuses, ordering dinner with friends breaks down into messy WhatsApp lists, strict budget math, and one student fronting a ₹1,000 bill. Meet **Swiggy Squad** — AI group ordering with automatic UPI splitting, built natively inside Swiggy and powered by Swiggy’s official MCP servers."*

### `0:12 – 0:24` | Quick Campus Preset & AI Trigger *(Screen 1 → Screen 2)*
- **Action:** Click the **`Late Night Study`** preset card (`5 friends • ₹150/head • 3V • 2NV`). Watch the brief shimmer animation and watch `search_restaurants` + `get_menu` fire on the **right MCP Trace panel**.
- **Voiceover:**
  > *"Tapping the ‘Late Night Study’ preset launches the **AI Budget Combo Builder** for 5 friends, ₹150 per head, 3 Veg and 2 Non-Veg. On the right, notice our **Swiggy MCP Live Trace** panel firing real-time `search_restaurants` and `get_menu` calls against `mcp.swiggy.com/food` — running here in deterministic simulated mode for a rock-solid demo."*

### `0:24 – 0:38` | Load AI Ranked Combo *(Screen 2: AI Combo Builder)*
- **Action:** Point cursor at **Biryani & Bowl Co. — ₹147/person** (`AI Best Match`, `SQUAD100 −₹100`, `Save ₹140+ vs solo`). Click **`Load into Shared Cart`**.
- **Voiceover:**
  > *"Within a second, AI ranks 3 budget-matched combos. Our top pick from **Biryani & Bowl Co.** lands at **₹147 per person** — under budget with `SQUAD100` auto-applied and exact Veg/Non-Veg assignments. One tap loads everything into our **Live Shared Cart**, triggering `update_cart`, `apply_coupon`, and `get_bill_breakdown`."*

### `0:38 – 0:54` | Multiplayer Live Cart + Instamart Add-on *(Screen 3: Live Cart)*
- **Action:**
  1. Click **`Simulate Friend Joining`** once (watch **Sneha** join with *Masala Maggi Cheese Bowl* and the avatar strip + bill meter update live!).
  2. Scroll slightly and click **`+ Split`** on **Coca-Cola Zero Sugar** in the **1-Tap Instamart Add-ons** strip.
  3. Briefly point to the **purple `/im` badge** inside the MCP Live Trace panel (`instamart_search`, `instamart_update_cart`).
- **Voiceover:**
  > *"Friends join via the share link with zero app hassle. Watch **Sneha** jump in and add a Maggi bowl — her share and the total update instantly. Need late-night drinks? One tap adds **Coke Zero from Instamart**, firing `instamart_search` and `instamart_update_cart` on `mcp.swiggy.com/im`, split equally across all 6 friends."*

### `0:54 – 1:09` | Auto UPI Split Checkout *(Screen 3 → Screen 4)*
- **Action:**
  1. Click **`Auto UPI Split`** sticky button.
  2. On **Screen 4**, click **`QR / Link`** on Aarav’s card for 2 seconds to flash the generated UPI QR + deep-link modal, then close it.
  3. Click **`Simulate Friend Paying`** twice quickly (`1/6` → `2/6` Paid) to show the progress bar advancing.
- **Voiceover:**
  > *"Here’s the magic: **Auto UPI Split** divides packaging, GST, and coupon discounts proportionally — and delivery equally — matching the grand total to the exact rupee. Every friend gets their own UPI link and QR code, with live payment tracking."*

### `1:09 – 1:22` | All Paid, Order Placed & Technical Wrap *(Screen 4 Confirmed + MCP Spec)*
- **Action:**
  1. Click **`Pay All`** → watch progress hit 100% and smoothly fire `place_order`, transitioning to the green **Order Placed!** tracking screen (showing both Restaurant KOT + synced Instamart sub-order).
  2. Briefly click the **`MCP Client Spec`** tab inside the right inspector panel for 2 seconds so judges see the real `Streamable HTTP + OAuth 2.1` contract.
- **Voiceover:**
  > *"The moment everyone pays, `place_order` fires automatically — dispatching one consolidated kitchen order and syncing the Instamart bag to the hostel gate. Bigger baskets, fewer rider trips, and zero UPI chasing. That’s **Swiggy Squad** — thank you!"*

---

### Quick Rehearsal Checklist
- [ ] Microphone volume clear, no background notifications (turn on Windows Do Not Disturb).
- [ ] Expand 1 JSON payload in the MCP Trace panel briefly (e.g., `get_bill_breakdown` or `place_order`) so judges see real JSON-RPC 2.0 request/response structure.
- [ ] **Confidentiality check:** Record locally (OBS / Windows Snipping Tool / Loom local download) — do **not** publish code or deploy the prototype to any public URL or GitHub repo.

