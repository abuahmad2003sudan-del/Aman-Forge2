# FRAME — Quote-Flow Concept

**Status:** Original speculative demonstration for Aman Tech. This is not a commissioned client project, does not represent a real manufacturer, and does not generate a real product quote.

## What it demonstrates

- Responsive product-selection flow for a configurable window system.
- Procedural Three.js product model with adjustable dimensions, opening style, frame finish, glazing, and optional upgrades.
- Specification summary that can be copied and shared.
- Reduced-motion support, capped device pixel ratio, and a static visual fallback when WebGL is unavailable.
- No backend, customer database, production pricing, manufacturing rules, CAD output, or real CRM integration is connected.

## Run

Serve this folder over HTTPS or a local HTTP server. The page imports Three.js 0.170.0 as an ES module from jsDelivr and Google Fonts from Google Fonts. Opening the HTML directly using a `file://` URL may block module loading in some mobile browsers.

## Commercial purpose

This prototype illustrates Aman Tech's proposed **Visual Quote Flow** offer: a guided, mobile-first selection experience that turns product choices into a structured brief for a manufacturer's sales team. A production project would require the client's approved product model, compatibility rules, pricing or quote rules, and chosen CRM/lead destination.

## Verification

- Extracted module JavaScript passed `node --check`.
- Visual browser QA and device testing have not yet been performed.
- Pricing is deliberately omitted; no customer should treat the demo as an accurate quote.
