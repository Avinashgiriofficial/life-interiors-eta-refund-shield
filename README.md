# Life Interiors | Predictive Container-to-Door ETA & 90-Day Refund Shield

Interactive operations & AI copilot prototype built for **Life Interiors** (Lilyfield, NSW, Australia — `lifeinteriors.com.au`), designed around their editorial Australian warm-linen and olive-moss brand aesthetic (`#686B3B`, `#faf9f7`, `#1a1a1a`, `Lato`).

## Operational Problem Addressed
- **Multi-Month Container & Storefront ETA Slippage:** Sep–Dec 2026 ProductReview.com.au feedback highlights 2-to-5+ month furniture delivery delays (e.g., cushion covers, mattresses, bed-heads), pushed delivery windows, and reactive WISMO support spikes across a lean 11–50 person team.
- **90-Day Refund Cliff Friction & Address Mix-Ups:** Life Interiors' Help Centre enforces a 90-day leeway window beyond original promised lead times before full-refund cancellation, while manual order handling risks billing-vs.-shipping address mix-ups and split tracking across **Australia Post** and **Designer Transport**.

## Key Prototype Capabilities
1. **Predictive Container-to-Door ETA & 90-Day Refund Radar (`#tab-dashboard`)**
   - Upload any Shopify/ERP order CSV (or load/download the synthetic dataset) to score order slippage risk in real time.
   - Highlights orders within 14 days of the 90-day refund cliff and automatically flags billing-vs.-shipping postcode/address mismatches.
   - Filterable by carrier lane (`Australia Post`, `Designer Transport`), risk tier (`P1`, `P2`, `On Track`), and instant search.
2. **GenAI Exception-Triage & Proactive Outreach Copilot (`#tab-copilot`)**
   - One-click generation of tone-calibrated customer ETA updates, partial-dispatch offers, address verification requests, and internal Fulfillment Specialist expedite tickets.
   - Includes a live outreach audit queue and copy-to-clipboard workflow.

## Target Business Impact
- **WISMO Ticket Volume:** -30% to -45%
- **90-Day Policy Cancellations:** -25%
- **Address-Mismatch Dispatch Errors:** -80%

## Run Locally
Serve the folder with any static HTTP server:
```bash
python -m http.server 8081
```
Then open `http://localhost:8081` in desktop or mobile viewport.
