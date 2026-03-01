# Pages Directory

This folder centralizes all HTML pages separated by use case.

## Folder Structure

### `/legal`
- **apple-policy.html** — Apple App Store Compliance Guidelines
- **ccpa-policy.html** — California Consumer Privacy Act compliance
- **compliance.html** — Main Compliance Hub (index of all policies)
- **gdpr-policy.html** — EU General Data Protection Regulation
- **intl-export-policy.html** — International Trade & Export Controls
- **play-store-policy.html** — Google Play Store Compliance
- **privacy.html** — Privacy Policy
- **terms.html** — Terms of Service

### `/system`
- **system config.html** — System Configuration page
- **system failure.html** — System Failure / Error page
- **flight_battle_background.html** — Flight Battle Background page

### `/info`
- **docs.html** — Documentation and Information Hub
- **codex.html** — Squadron Codex (ranks, systems, factions, xenology)
- **leaderboard.html** — Leaderboard and player statistics display
- **profile.html** — Player profile and hangar view

## Navigation

All pages in `/legal` cross-link to each other (same folder). Back links to root index.html use relative paths: `../../index.html`

UI templates in `src/ui/` link to legal pages using relative paths: `../pages/legal/filename.html`

## Usage

To link to a legal page from a UI component:
```html
<a href="../pages/legal/privacy.html">Privacy Policy</a>
<a href="../pages/legal/compliance.html">Compliance</a>
```

To link back to root index.html from a page:
```html
<a href="../../index.html">Return to App</a>
```
