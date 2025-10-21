# Apple Ads SDK for Node.js

A comprehensive Node.js SDK for the Apple Search Ads API, providing easy access to campaign management, ad groups, keywords, and reporting functionality.

## Features

- Full TypeScript support with comprehensive type definitions
- OAuth 2.0 authentication with automatic token management
- Automatic organization ID detection (no manual configuration needed)
- Campaign management (create, read, update, delete)
- Ad Group management
- Keyword and Negative Keyword management
- Comprehensive reporting capabilities
- Promise-based API
- Automatic request retries and error handling

## Installation

```bash
npm install apple-ads-sdk
```

## Prerequisites

Before using this SDK, you need to:

1. Set up an Apple Search Ads account
2. Create an API user in your Apple Search Ads account
3. Generate API credentials (Client ID, Team ID, Key ID, and Private Key)

For detailed instructions, visit the [Apple Search Ads API documentation](https://developer.apple.com/documentation/apple_search_ads).

## Quick Start

```typescript
import AppleAdsSDK from 'apple-ads-sdk';

const sdk = new AppleAdsSDK({
  clientId: 'YOUR_CLIENT_ID',
  teamId: 'YOUR_TEAM_ID',
  keyId: 'YOUR_KEY_ID',
  privateKey: 'YOUR_PRIVATE_KEY', // PEM format
  // orgId is optional - SDK will auto-detect from your account
});

// List all campaigns
const campaigns = await sdk.campaigns.list();
console.log(campaigns);

// Get a specific campaign
const campaign = await sdk.campaigns.get(123456);

// Create a new campaign
const newCampaign = await sdk.campaigns.create({
  name: 'My Campaign',
  adamId: 123456789,
  budgetAmount: {
    amount: '1000',
    currency: 'USD',
  },
});
```

## Authentication

The SDK uses OAuth 2.0 for authentication. You need to provide your API credentials when initializing the SDK:

```typescript
const sdk = new AppleAdsSDK({
  clientId: 'SEARCHADS.xxx',
  teamId: 'YOUR_TEAM_ID',
  keyId: 'YOUR_KEY_ID',
  privateKey: `-----BEGIN PRIVATE KEY-----
YOUR_PRIVATE_KEY_CONTENT
-----END PRIVATE KEY-----`,
  // orgId is optional - if not provided, SDK will auto-detect from your account
});
```

The SDK automatically handles:
- Token generation and renewal
- Organization ID detection (fetched from `/acls` endpoint on first API call)

If you have multiple organizations, you can specify which one to use:

```typescript
const sdk = new AppleAdsSDK({
  clientId: 'SEARCHADS.xxx',
  teamId: 'YOUR_TEAM_ID',
  keyId: 'YOUR_KEY_ID',
  privateKey: 'YOUR_PRIVATE_KEY',
  orgId: '123456789', // Optional: specify organization ID
});
```

## API Reference

### Campaigns

```typescript
// List all campaigns
await sdk.campaigns.list();

// Get a specific campaign
await sdk.campaigns.get(campaignId);

// Create a campaign
await sdk.campaigns.create(campaignData);

// Update a campaign
await sdk.campaigns.update(campaignId, updates);

// Delete a campaign
await sdk.campaigns.delete(campaignId);

// Find campaigns by name
await sdk.campaigns.findByName('Campaign Name');
```

### Ad Groups

```typescript
// List ad groups for a campaign
await sdk.adGroups.list(campaignId);

// Get a specific ad group
await sdk.adGroups.get(campaignId, adGroupId);

// Create an ad group
await sdk.adGroups.create(campaignId, adGroupData);

// Update an ad group
await sdk.adGroups.update(campaignId, adGroupId, updates);

// Delete an ad group
await sdk.adGroups.delete(campaignId, adGroupId);

// Find ad groups by name
await sdk.adGroups.findByName(campaignId, 'Ad Group Name');
```

### Keywords

```typescript
// List keywords for an ad group
await sdk.keywords.list(campaignId, adGroupId);

// Get a specific keyword
await sdk.keywords.get(campaignId, adGroupId, keywordId);

// Create keywords in bulk
await sdk.keywords.createBulk(campaignId, adGroupId, [
  { text: 'keyword1', matchType: 'BROAD' },
  { text: 'keyword2', matchType: 'EXACT' },
]);

// Create a single keyword
await sdk.keywords.create(campaignId, adGroupId, {
  text: 'my keyword',
  matchType: 'BROAD',
  bidAmount: { amount: '1.00', currency: 'USD' },
});

// Update a keyword
await sdk.keywords.update(campaignId, adGroupId, keywordId, updates);

// Delete a keyword
await sdk.keywords.delete(campaignId, adGroupId, keywordId);

// Negative keywords
await sdk.keywords.listNegative(campaignId);
await sdk.keywords.createNegative(campaignId, negativeKeywordData);
```

### Reports

```typescript
// Create a reporting request
const reportRequest = {
  startTime: '2025-01-01',
  endTime: '2025-01-31',
  granularity: 'DAILY',
  returnRowTotals: true,
  returnGrandTotals: true,
};

// Get campaign reports
await sdk.reports.getCampaignReports(campaignId, reportRequest);

// Get ad group reports
await sdk.reports.getAdGroupReports(campaignId, reportRequest);

// Get keyword reports
await sdk.reports.getKeywordReports(campaignId, reportRequest);

// Get all campaigns reports
await sdk.reports.getAllCampaignsReports(reportRequest);

// Helper method for basic reporting
const request = sdk.reports.createReportingRequest(
  '2025-01-01',
  '2025-01-31',
  'DAILY'
);
```

## Advanced Usage

### Using Selectors for Filtering

```typescript
import { Operator } from 'apple-ads-sdk';

const selector = {
  conditions: [
    {
      field: 'status',
      operator: Operator.EQUALS,
      values: ['ENABLED'],
    },
  ],
  orderBy: [
    {
      field: 'modificationTime',
      sortOrder: 'DESCENDING',
    },
  ],
  pagination: {
    offset: 0,
    limit: 100,
  },
};

const campaigns = await sdk.campaigns.list(selector);
```

### Error Handling

```typescript
try {
  const campaign = await sdk.campaigns.get(123456);
} catch (error) {
  console.error('Error fetching campaign:', error.message);
}
```

### Clearing Authentication

```typescript
// Clear cached OAuth credentials
sdk.clearAuth();
```

## TypeScript Support

This SDK is written in TypeScript and includes comprehensive type definitions:

```typescript
import {
  Campaign,
  AdGroup,
  Keyword,
  MatchType,
  CampaignStatus,
  ReportingRequest,
} from 'apple-ads-sdk';

const campaign: Campaign = {
  name: 'My Campaign',
  adamId: 123456789,
  status: CampaignStatus.ENABLED,
  budgetAmount: {
    amount: '1000.00',
    currency: 'USD',
  },
};
```

## API Versioning

This SDK uses Apple Search Ads API v5. The base URL is:
```
https://api.searchads.apple.com/api/v5
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Links

- [Apple Search Ads API Documentation](https://developer.apple.com/documentation/apple_search_ads)
- [Apple Search Ads Help](https://searchads.apple.com/help)

## Support

For issues and questions, please use the GitHub issue tracker.
