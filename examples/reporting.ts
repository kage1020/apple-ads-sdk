import AppleAdsSDK, { Granularity, GroupBy } from '../src';

// Initialize the SDK
const sdk = new AppleAdsSDK({
  clientId: process.env.APPLE_ADS_CLIENT_ID!,
  teamId: process.env.APPLE_ADS_TEAM_ID!,
  keyId: process.env.APPLE_ADS_KEY_ID!,
  privateKey: process.env.APPLE_ADS_PRIVATE_KEY!,
  // orgId is optional - SDK will auto-detect from your account
  // orgId: process.env.APPLE_ADS_ORG_ID,
});

async function reportingExample() {
  try {
    // Define date range - last 30 days
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 30);

    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];

    // 1. Get all campaigns report
    console.log('Fetching all campaigns report...');
    const allCampaignsReport = await sdk.reports.getAllCampaignsReports({
      startTime: startDateStr,
      endTime: endDateStr,
      granularity: Granularity.DAILY,
      returnRowTotals: true,
      returnGrandTotals: true,
    });

    console.log('Total campaigns in report:', allCampaignsReport.reportingDataResponse.row.length);
    if (allCampaignsReport.grandTotals) {
      console.log('Grand totals:', allCampaignsReport.grandTotals.total);
    }

    // 2. Get detailed campaign report for first campaign
    if (allCampaignsReport.reportingDataResponse.row.length > 0) {
      const firstCampaignId = allCampaignsReport.reportingDataResponse.row[0].metadata?.campaignId;

      if (firstCampaignId) {
        console.log(`\nFetching detailed report for campaign ${firstCampaignId}...`);

        const campaignReport = await sdk.reports.getCampaignReports(firstCampaignId, {
          startTime: startDateStr,
          endTime: endDateStr,
          granularity: Granularity.DAILY,
          returnRowTotals: true,
          returnGrandTotals: true,
        });

        console.log('Campaign performance:');
        campaignReport.reportingDataResponse.row.forEach((row) => {
          if (row.total) {
            console.log(`  Impressions: ${row.total.impressions || 0}`);
            console.log(`  Taps: ${row.total.taps || 0}`);
            console.log(`  Installs: ${row.total.installs || 0}`);
            console.log(`  Spend: ${row.total.localSpend?.amount || 0} ${row.total.localSpend?.currency}`);
            console.log(`  TTR: ${row.total.ttr ? (row.total.ttr * 100).toFixed(2) + '%' : '0%'}`);
          }
        });

        // 3. Get ad group level report
        console.log('\nFetching ad group reports...');
        const adGroupReport = await sdk.reports.getAdGroupReports(firstCampaignId, {
          startTime: startDateStr,
          endTime: endDateStr,
          granularity: Granularity.MONTHLY,
          returnRowTotals: true,
          returnGrandTotals: true,
        });

        console.log(`Found ${adGroupReport.reportingDataResponse.row.length} ad groups`);

        // 4. Get keyword level report
        console.log('\nFetching keyword reports...');
        const keywordReport = await sdk.reports.getKeywordReports(firstCampaignId, {
          startTime: startDateStr,
          endTime: endDateStr,
          granularity: Granularity.DAILY,
          returnRowTotals: true,
          selector: {
            orderBy: [
              {
                field: 'localSpend',
                sortOrder: 'DESCENDING',
              },
            ],
            pagination: {
              offset: 0,
              limit: 10,
            },
          },
        });

        console.log('\nTop 10 keywords by spend:');
        keywordReport.reportingDataResponse.row.forEach((row, index) => {
          if (row.metadata && row.total) {
            console.log(`${index + 1}. ${row.metadata.keyword}`);
            console.log(`   Spend: ${row.total.localSpend?.amount} ${row.total.localSpend?.currency}`);
            console.log(`   Installs: ${row.total.installs || 0}`);
            console.log(`   Avg CPA: ${row.total.avgCPA?.amount} ${row.total.avgCPA?.currency}`);
          }
        });

        // 5. Get search terms report
        console.log('\nFetching search terms report...');
        const searchTermsReport = await sdk.reports.getSearchTermReports(firstCampaignId, {
          startTime: startDateStr,
          endTime: endDateStr,
          granularity: Granularity.DAILY,
          returnRowTotals: true,
          returnGrandTotals: true,
        });

        console.log(`Found ${searchTermsReport.reportingDataResponse.row.length} search terms`);

        // 6. Geographic reporting
        console.log('\nFetching geographic breakdown...');
        const geoReport = await sdk.reports.getCampaignReports(firstCampaignId, {
          startTime: startDateStr,
          endTime: endDateStr,
          granularity: Granularity.MONTHLY,
          groupBy: [GroupBy.COUNTRY_OR_REGION],
          returnRowTotals: true,
        });

        console.log('Performance by country:');
        geoReport.reportingDataResponse.row.forEach((row) => {
          if (row.metadata?.countryOrRegion && row.total) {
            console.log(`  ${row.metadata.countryOrRegion}:`);
            console.log(`    Impressions: ${row.total.impressions || 0}`);
            console.log(`    Installs: ${row.total.installs || 0}`);
          }
        });
      }
    }

    console.log('\nReporting example completed!');
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the example
reportingExample();
