# Changelog

## 1.1.1

- Published from GitHub Actions with an npm provenance statement. No code changes from 1.1.0.

## 1.1.0

- Rewritten in TypeScript on the official n8n node starter layout (`@n8n/node-cli`), compiled to `dist/`.
- New operations: **Check Google Rank** and **Check Maps Rank**.
- Google Maps: **Simplify** output (10 key fields per place), **Limit** up to 200, and new options: photos, reviews sort order, zoom, only matching places.
- Google Search: results country and language filters; **Full Response** option replaces **Split Results Into Items**.
- Light and dark icons for the node and the credential; credential test calls the free `/v1/account` endpoint.
- Codex categories updated to n8n's current list; README with example workflows.
- Author email now matches the npm owner.

## 1.0.0

- First release: Google Search, Google Maps and Get Account.
