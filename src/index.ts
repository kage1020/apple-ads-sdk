import { AppleAdsClient } from './client';
import { CampaignsResource } from './resources/campaigns';
import { AdGroupsResource } from './resources/adgroups';
import { KeywordsResource } from './resources/keywords';
import { ReportsResource } from './resources/reports';
import { AppleAdsConfig } from './types';

/**
 * Apple Search Ads SDK for Node.js
 */
export class AppleAdsSDK {
  private client: AppleAdsClient;

  public readonly campaigns: CampaignsResource;
  public readonly adGroups: AdGroupsResource;
  public readonly keywords: KeywordsResource;
  public readonly reports: ReportsResource;

  constructor(config: AppleAdsConfig) {
    this.client = new AppleAdsClient(config);

    // Initialize resources
    this.campaigns = new CampaignsResource(this.client);
    this.adGroups = new AdGroupsResource(this.client);
    this.keywords = new KeywordsResource(this.client);
    this.reports = new ReportsResource(this.client);
  }

  /**
   * Clear cached OAuth credentials
   */
  clearAuth(): void {
    this.client.clearAuth();
  }
}

// Export types
export * from './types';

// Export default
export default AppleAdsSDK;
