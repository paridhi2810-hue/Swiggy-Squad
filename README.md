# Swiggy Squad — Campus Challenge Local Prototype

> **Strictly Confidential:** Local-only prototype built for the Swiggy Campus Challenge (*"What should Swiggy build next for India’s college students?"*). Do **not** deploy publicly or push to any public repository.

## Run Locally
```bash
npm install
npm run dev
```
Open **`http://127.0.0.1:5173`** in your browser.

## What’s Included
1. **Interactive Webapp Prototype (`src/`)**
   - **Left View:** Mobile Swiggy-styled UI with all 4 flows:
     1. **Start a Squad** (Campus presets + Shareable Invite Link modal)
     2. **AI Budget Combo Builder** (Group size, ₹/head slider, Veg/Non-Veg/Jain steppers, ranked combos)
     3. **Live Shared Cart** (Name-tagged items, *Simulate Friend Joining* button, 1-tap *Instamart Add-ons*, smart coupons)
     4. **Auto UPI Split Checkout** (Exact-rupee proportional split, per-member QR & UPI deep-link modal, live payment tracker, Order Confirmed tracking)
   - **Right View (Toggleable):** **Swiggy MCP Live Trace** inspector logging realistic JSON-RPC 2.0 calls for `mcp.swiggy.com/food` and `mcp.swiggy.com/im` (deterministic simulated mode + `MCP Client Spec` tab).
2. **`BUSINESS_CASE_5_SLIDES.md`** — Slide-ready content, reconciled unit economics, multi-stakeholder journeys, pilot-to-scale roadmap, and `[INSERT ...]` placeholders for Slide 1 survey data.
3. **`VIDEO_WALKTHROUGH_SCRIPT.md`** — Timestamped 80–85 second narration + click choreography script.

