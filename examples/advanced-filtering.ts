import AppleAdsSDK, { Operator, SortOrder } from '../src';

// Initialize the SDK
const sdk = new AppleAdsSDK({
  clientId: process.env.APPLE_ADS_CLIENT_ID!,
  teamId: process.env.APPLE_ADS_TEAM_ID!,
  keyId: process.env.APPLE_ADS_KEY_ID!,
  privateKey: process.env.APPLE_ADS_PRIVATE_KEY!,
  // orgId is optional - SDK will auto-detect from your account
  // orgId: process.env.APPLE_ADS_ORG_ID,
});

async function advancedFilteringExample() {
  try {
    // 1. Find campaigns with specific status
    console.log('Finding enabled campaigns...');
    const enabledCampaigns = await sdk.campaigns.list({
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
          sortOrder: SortOrder.DESCENDING,
        },
      ],
      pagination: {
        offset: 0,
        limit: 10,
      },
    });
    console.log(`Found ${enabledCampaigns.data.length} enabled campaigns`);

    // 2. Find campaigns by name pattern
    console.log('\nSearching campaigns by name...');
    const searchResults = await sdk.campaigns.list({
      conditions: [
        {
          field: 'name',
          operator: Operator.CONTAINS,
          values: ['Holiday'],
        },
      ],
    });
    console.log(`Found ${searchResults.data.length} campaigns with "Holiday" in name`);

    // 3. Find high-budget campaigns
    console.log('\nFinding high-budget campaigns...');
    const highBudgetCampaigns = await sdk.campaigns.list({
      conditions: [
        {
          field: 'budgetAmount',
          operator: Operator.GREATER_THAN,
          values: ['5000'],
        },
      ],
      orderBy: [
        {
          field: 'budgetAmount',
          sortOrder: SortOrder.DESCENDING,
        },
      ],
    });
    console.log(`Found ${highBudgetCampaigns.data.length} high-budget campaigns`);

    // 4. Complex filtering with multiple conditions
    console.log('\nApplying complex filters...');
    const complexResults = await sdk.campaigns.list({
      conditions: [
        {
          field: 'status',
          operator: Operator.IN,
          values: ['ENABLED', 'PAUSED'],
        },
        {
          field: 'budgetAmount',
          operator: Operator.GREATER_THAN,
          values: ['1000'],
        },
      ],
      orderBy: [
        {
          field: 'budgetAmount',
          sortOrder: SortOrder.DESCENDING,
        },
      ],
      pagination: {
        offset: 0,
        limit: 20,
      },
    });
    console.log(`Found ${complexResults.data.length} campaigns matching complex criteria`);

    // 5. Advanced keyword filtering
    if (complexResults.data.length > 0) {
      const campaignId = complexResults.data[0].id!;

      console.log('\nFetching ad groups for first campaign...');
      const adGroups = await sdk.adGroups.list(campaignId);

      if (adGroups.data.length > 0) {
        const adGroupId = adGroups.data[0].id!;

        console.log('\nFinding active keywords...');
        const activeKeywords = await sdk.keywords.list(campaignId, adGroupId, {
          conditions: [
            {
              field: 'status',
              operator: Operator.EQUALS,
              values: ['ACTIVE'],
            },
          ],
          orderBy: [
            {
              field: 'bidAmount',
              sortOrder: SortOrder.DESCENDING,
            },
          ],
        });
        console.log(`Found ${activeKeywords.data.length} active keywords`);
      }
    }

    console.log('\nAdvanced filtering example completed!');
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the example
advancedFilteringExample();
