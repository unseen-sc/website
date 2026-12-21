# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who use Snapchat's web client and want a browser extension that gives them visibility into and control over presence/read-receipt signals, plus message-management tools. They're technical enough to side-load an unpacked Chrome extension (Developer Mode required) — this is not a Chrome Web Store install.

## Product Purpose

Unseen is a Manifest V3 Chrome extension injected into www.snapchat.com. It intercepts Snapchat's own web client state to expose presence/activity signals (who's peeking, typing, present) that Snapchat doesn't surface natively, gives users tools to manage their message history and media, and lets users control which of their own activity signals get reported back to Snapchat.

## Positioning

Deep, real-time interception of Snapchat web's own client state (its store, its read-receipt and typing-indicator network calls) — not a bookmarklet or a passive viewer. This is what lets it both surface signals Snapchat hides (peeking, presence) and suppress signals Snapchat normally sends (typing, view receipts) in real time.

## Operating Context

- Ships as an unpacked MV3 Chrome extension; users must enable Developer Mode and "Load unpacked" — there is no Chrome Web Store listing (likely incompatible with Snapchat's Terms of Service).
- The extension repo on GitHub is private. Releases are distributed only through the Unseen API (`api.unseen.cv`), which proxies the latest GitHub release's `.zip` asset so the source stays private while the download stays public.
- `GET /version` reports the latest version, publish date, an update-grace-period length, release notes, and whether a downloadable asset exists. `GET /version/download` streams that asset. The extension's own UI polls this to show update banners / update-required screens.
- `POST /events` ingests usage analytics: an install id, an optional license token, event name + free-form properties, a timestamp, and the caller's IP (server-recorded). This is real, currently-undisclosed data collection the site must account for.
- Currently framed as "Beta / in development."

## Capabilities and Constraints

- **Presence detection**: peeking (👀), typing indicators, present/away, join/leave activity, all in real time.
- **Peeking**: half-swipe a conversation in the chat list to preview it with view/typing signals forced off for that visit, without it counting as a normal open.
- **Message management**: auto-save messages in active conversations, mass save/unsave, mass delete, export a conversation.
- **Media saving**: save images/videos from conversations.
- **Privacy controls**: prevent typing indicators from being sent, prevent snap-view reporting, prevent displayed-message (read receipt) reporting, take screenshots without detection, always appear present/online, block Snapchat's own metrics and story-view-tracking network calls, allow multiple Snapchat tabs open at once.
- **Bitmoji presence customization (PC/Mobile/Hidden)** exists in code but is currently broken/disabled in the product — do not advertise as available.
- **Advanced/developer**: expose Snapchat's internal state store, debug messages, Escape key closes the active chat.
- A Stripe-backed Pro/license tier (redeem, activate, deactivate, entitlements) exists in the product. **Explicitly out of scope for this redesign** — no pricing, no Pro-gating, no license CTA on the site, per product decision.
- Not affiliated with Snap Inc.; using the extension may violate Snapchat's Terms of Service and risk account action. This risk disclosure is a standing product commitment, not just footer boilerplate — it must survive the redesign.

## Brand Commitments

- Name "Unseen," with the three-bar ghost as its mark. Logo files and usage rules are in the `unseen-sc/brand` repository.
- Tri-color brand palette spelling the name: **UN** = `#f23c57` (red), **SE** = `#0eadff` (blue), **EN** = `#39ca8e` (green), on a near-black background `#131313`.
- Contact channels: Discord (`https://lix.qa/dc`), email (`dev@lixqa.cc`).
- Developer credit: "Lixqa Development" (`https://lix.qa/`).
- Domain: `unseen.cv`.

## Evidence on Hand

- No install/user counts, ratings, GitHub stars, or testimonials are available. Do not fabricate any — feature descriptions carry the page.
- No public changelog page exists yet. GitHub release notes are available through the API's `notes` field but surfacing them is not required for this redesign.

## Product Principles

1. Be transparent about what the extension changes and reports — it manipulates signals other people on Snapchat can see.
2. Don't downplay the account-suspension risk; informed consent before install matters more than a clean pitch.
3. Match the site's maturity to the product's actual maturity: real current version, self-serve download, no invented scale or social proof.
4. Keep licensing/pricing off the public surface until the product decision to announce it is made.

## Accessibility & Inclusion

No product-specific requirement established.
