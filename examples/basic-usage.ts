import AppleAdsSDK, { CampaignStatus, MatchType } from '../src';

// Initialize the SDK with your credentials
const sdk = new AppleAdsSDK({
  clientId: process.env.APPLE_ADS_CLIENT_ID!,
  teamId: process.env.APPLE_ADS_TEAM_ID!,
  keyId: process.env.APPLE_ADS_KEY_ID!,
  privateKey: process.env.APPLE_ADS_PRIVATE_KEY!,
  // orgId is optional - SDK will auto-detect from your account
  // orgId: process.env.APPLE_ADS_ORG_ID,
});

async function basicExample() {
  try {
    // 1. List all campaigns
    console.log('Fetching all campaigns...');
    const allCampaigns = await sdk.campaigns.list();
    console.log(`Found ${allCampaigns.data.length} campaigns`);

    // 2. Create a new campaign
    console.log('\nCreating a new campaign...');
    const newCampaign = await sdk.campaigns.create({
      name: 'My Test Campaign',
      adamId: 123456789, // Your app's Adam ID
      budgetAmount: {
        amount: '1000.00',
        currency: 'USD',
      },
      dailyBudgetAmount: {
        amount: '100.00',
        currency: 'USD',
      },
      status: CampaignStatus.PAUSED,
    });
    console.log('Campaign created:', newCampaign);

    // 3. Create an ad group
    console.log('\nCreating an ad group...');
    const newAdGroup = await sdk.adGroups.create(newCampaign.id!, {
      name: 'My Ad Group',
      defaultCpcBid: {
        amount: '0.50',
        currency: 'USD',
      },
      cpaGoal: {
        amount: '5.00',
        currency: 'USD',
      },
    });
    console.log('Ad group created:', newAdGroup);

    // 4. Add keywords
    console.log('\nAdding keywords...');
    const keywords = await sdk.keywords.createBulk(
      newCampaign.id!,
      newAdGroup.id!,
      [
        {
          text: 'mobile app',
          matchType: MatchType.BROAD,
          bidAmount: {
            amount: '0.75',
            currency: 'USD',
          },
        },
        {
          text: 'productivity app',
          matchType: MatchType.EXACT,
          bidAmount: {
            amount: '1.00',
            currency: 'USD',
          },
        },
      ]
    );
    console.log(`Added ${keywords.length} keywords`);

    // 5. Add negative keywords
    console.log('\nAdding negative keywords...');
    await sdk.keywords.createNegativeBulk(newCampaign.id!, [
      {
        text: 'free',
        matchType: MatchType.EXACT,
      },
      {
        text: 'crack',
        matchType: MatchType.BROAD,
      },
    ]);
    console.log('Negative keywords added');

    // 6. Get campaign reports
    console.log('\nFetching campaign reports...');
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 30); // Last 30 days

    const reportRequest = sdk.reports.createReportingRequest(
      startDate.toISOString().split('T')[0],
      endDate.toISOString().split('T')[0],
      'DAILY'
    );

    const reports = await sdk.reports.getCampaignReports(
      newCampaign.id!,
      reportRequest
    );
    console.log('Report data:', reports);

    // 7. Update campaign status
    console.log('\nUpdating campaign status...');
    const updatedCampaign = await sdk.campaigns.update(newCampaign.id!, {
      status: CampaignStatus.ENABLED,
    });
    console.log('Campaign status updated:', updatedCampaign.status);

    console.log('\nExample completed successfully!');
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the example
basicExample();
