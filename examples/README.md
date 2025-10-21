# Apple Ads SDK Examples

This directory contains examples demonstrating how to use the Apple Ads SDK for Node.js.

## Setup

Before running these examples, you need to set up your environment variables:

```bash
export APPLE_ADS_CLIENT_ID="SEARCHADS.xxx"
export APPLE_ADS_TEAM_ID="YOUR_TEAM_ID"
export APPLE_ADS_KEY_ID="YOUR_KEY_ID"
export APPLE_ADS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
YOUR_PRIVATE_KEY_CONTENT
-----END PRIVATE KEY-----"
# APPLE_ADS_ORG_ID is optional - SDK will auto-detect from your account
# export APPLE_ADS_ORG_ID="YOUR_ORG_ID"
```

Alternatively, you can create a `.env` file in the project root (make sure it's in `.gitignore`).

**Note:** The `orgId` is now optional. If not provided, the SDK will automatically fetch it from your account using the `/acls` endpoint.

## Running Examples

First, build the SDK:

```bash
npm run build
```

Then run any example:

```bash
ts-node examples/basic-usage.ts
ts-node examples/advanced-filtering.ts
ts-node examples/reporting.ts
```

## Examples

### basic-usage.ts

Demonstrates the fundamental operations:
- Listing campaigns
- Creating campaigns, ad groups, and keywords
- Adding negative keywords
- Fetching reports
- Updating campaign status

### advanced-filtering.ts

Shows how to use selectors for advanced filtering:
- Finding campaigns by status
- Searching by name patterns
- Filtering by budget amount
- Complex multi-condition queries
- Sorting and pagination

### reporting.ts

Comprehensive reporting examples:
- All campaigns report
- Campaign-level reports
- Ad group reports
- Keyword reports
- Search terms reports
- Geographic breakdown
- Performance metrics analysis

## Notes

- These examples use test data and should be adapted for your specific use case
- Always test in a development environment first
- Be careful with bulk operations to avoid accidental changes
- Check the [official Apple Search Ads API documentation](https://developer.apple.com/documentation/apple_search_ads) for the latest API specifications
