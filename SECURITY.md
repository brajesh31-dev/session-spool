# Security and privacy

This static toy has no external API, accounts, cookies, browser persistence, personal-data fields, real booking system, device identifiers or automated communication. Inputs are limited to predefined room and session options and a local fictional catalogue request. External source links require intentional activation. Hosting and browser infrastructure may retain ordinary request logs independent of this application.

Runtime scenario validation checks declared dimensions, identifiers, feature tokens, block availability and priority bounds before doing allocation. The app renders data with textContent and created elements, not unchecked HTML. It uses a restrictive local-origin CSP for scripts, styles, images and network connections, denies object embedding, base changes and form submissions. Those controls reduce accidental exposure but do not protect against a compromised origin or browser.

If you discover a security issue, use a verified private report channel where available. Include the affected path, environment and fictional reproduction, not real event records, personal details, credentials or exploit disclosures in a public issue. No guaranteed response interval or bounty is implied.
