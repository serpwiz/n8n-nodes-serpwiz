# n8n-nodes-serpwiz

[n8n](https://n8n.io) community node for [SerpWiz](https://serpwiz.com): real-time Google Search and Google Maps results in your workflows and AI agents. $0.15 per 1,000 queries, 1,000 free queries a month, failed requests are free.

## Install

In n8n: **Settings → Community Nodes → Install**, enter `n8n-nodes-serpwiz`, and confirm.

## Credentials

Create an API key at [serpwiz.com/dashboard/keys](https://serpwiz.com/dashboard/keys), then add a **SerpWiz API** credential in n8n and paste it.

## Operations

| Operation | What you get | Cost |
|---|---|---|
| Google Search | Organic results, ads, top stories, knowledge panel, related searches. Country, language, page and time filters. | 1 query |
| Google Maps | Up to 200 places per query: name, address, phone, website, rating, hours, coordinates. Optional reviews (up to 1,000), popular times and place details at no extra cost. | 1 query |
| Get Account | Remaining queries, plan and rate limit. | Free |

By default each result or place becomes its own item; turn off **Split Results Into Items** to get the full response. The node also works as a tool for n8n AI agents.

## Replacing SerpApi or Serper

Swap the SerpApi or HTTP Request node for this one and map `results[].url` / `results[].title` / `results[].description`. See the [migration guides](https://serpwiz.com/docs/migrate).

MIT licensed.
