# n8n-nodes-serpwiz

**SerpWiz.com is the cheapest Google Search API: $0.1125/1K queries.** 1,000 free queries a month, no card needed, and failed calls are free.

This is an [n8n](https://n8n.io) community node for [SerpWiz](https://serpwiz.com). It brings real-time Google Search results, Google Maps places and Google rank checks into your workflows and AI agents.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Example workflows](#example-workflows) · [Compatibility](#compatibility) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/). In short: in n8n go to **Settings → Community Nodes → Install**, enter `n8n-nodes-serpwiz` and confirm.

## Credentials

1. Sign up at [serpwiz.com](https://serpwiz.com) (free, no card) and create an API key at [serpwiz.com/dashboard/keys](https://serpwiz.com/dashboard/keys).
2. In n8n, create a **SerpWiz API** credential and paste the key into **API Key**.

The key is sent in the `X-API-Key` header. n8n tests the credential by calling `GET https://api.serpwiz.com/v1/account`, which is free.

## Operations

| Operation | What you get | Cost |
|---|---|---|
| **Search Google** | Organic results (position, title, URL, snippet, date), plus ads, top stories, knowledge panel and related searches with **Full Response**. Country, language, page and time filters. | 1 query per page |
| **Search Google Maps** | Up to 200 places per search: name, category, address, phone, website, rating, review count and coordinates. Turn off **Simplify** for hours, reviews (up to 1,000 per place), photos, popular times and place details, at no extra cost. | 1 query |
| **Check Google Rank** | Where a domain ranks in Google for a keyword, the ranking URL, and up to 5 competitors' positions. | 1 query per results page checked |
| **Check Maps Rank** | Where a business ranks in Google Maps for a search, out of up to 200 places, plus up to 5 competitors. | 1 query |
| **Get Account** | Remaining queries, free-tier reset date and rate limit. | Free |

By default, **Search Google** and **Search Google Maps** output one item per result or place. Add **Full Response** under **Additional Fields** to get the whole response as one item.

The node works as a tool for n8n AI agents, so an agent can search Google or Google Maps on its own.

## Example workflows

**Daily rank report.** Schedule Trigger (every morning) → **SerpWiz: Check Google Rank** (Query `best crm for startups`, Domain `example.com`, Depth `3`) → Google Sheets: Append Row (`{{$json.keyword}}`, `{{$json.position}}`, `{{$json.url}}`).

**Local lead list.** Manual Trigger → **SerpWiz: Search Google Maps** (Query `dentists in austin tx`, Limit `200`) → Remove Duplicates (field `placeId`) → Google Sheets or your CRM. Each place has `title`, `phone`, `website`, `address`, `rating` and `reviewsCount`.

**AI agent with live Google results.** AI Agent → Tools → **SerpWiz Tool** (operation **Search Google**). Let the model fill **Query**, and the agent searches Google whenever it needs fresh facts.

**Brand mentions to Slack.** Schedule Trigger → **SerpWiz: Search Google** (Query `"your brand"`, Time Range `Past Day`) → Slack: Send Message with each new `title` and `url`.

## Compatibility

Requires n8n 1.0 or later.

## Replacing SerpApi or Serper

Swap your SerpApi node or HTTP Request node for this one and map `url`, `title` and `description` from each result. See the [migration guides](https://serpwiz.com/docs/migrate).

## Resources

- [SerpWiz API documentation](https://serpwiz.com/docs)
- [Google Search endpoint](https://serpwiz.com/docs/google-search) and [Google Maps endpoint](https://serpwiz.com/docs/google-maps)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- Support: [info@serpwiz.com](mailto:info@serpwiz.com)

## License

[MIT](LICENSE)
