import { AppleAdsClient } from '../client';
import { AdGroup, Selector, PagedResponse } from '../types';

/**
 * Ad Group Management Resource
 */
export class AdGroupsResource {
  private client: AppleAdsClient;

  constructor(client: AppleAdsClient) {
    this.client = client;
  }

  /**
   * Get all ad groups for a campaign
   */
  async list(campaignId: number, selector?: Selector): Promise<PagedResponse<AdGroup>> {
    const url = `/campaigns/${campaignId}/adgroups`;

    if (selector) {
      return this.client.post<PagedResponse<AdGroup>>(url + '/find', {
        selector,
      });
    }

    return this.client.get<PagedResponse<AdGroup>>(url);
  }

  /**
   * Get a specific ad group by ID
   */
  async get(campaignId: number, adGroupId: number): Promise<AdGroup> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}`;
    const response = await this.client.get<{ data: AdGroup }>(url);
    return response.data;
  }

  /**
   * Create a new ad group
   */
  async create(campaignId: number, adGroup: AdGroup): Promise<AdGroup> {
    const url = `/campaigns/${campaignId}/adgroups`;
    const response = await this.client.post<{ data: AdGroup }>(url, adGroup);
    return response.data;
  }

  /**
   * Update an existing ad group
   */
  async update(
    campaignId: number,
    adGroupId: number,
    adGroup: Partial<AdGroup>
  ): Promise<AdGroup> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}`;
    const response = await this.client.put<{ data: AdGroup }>(url, adGroup);
    return response.data;
  }

  /**
   * Delete an ad group
   */
  async delete(campaignId: number, adGroupId: number): Promise<void> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}`;
    await this.client.delete(url);
  }

  /**
   * Find ad groups by name
   */
  async findByName(campaignId: number, name: string): Promise<AdGroup[]> {
    const selector: Selector = {
      conditions: [
        {
          field: 'name',
          operator: 'CONTAINS',
          values: [name],
        },
      ],
    };

    const response = await this.list(campaignId, selector);
    return response.data;
  }
}
