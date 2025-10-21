import { AppleAdsClient } from '../client';
import { Campaign, Selector, PagedResponse } from '../types';

/**
 * Campaign Management Resource
 */
export class CampaignsResource {
  private client: AppleAdsClient;

  constructor(client: AppleAdsClient) {
    this.client = client;
  }

  /**
   * Get all campaigns for an organization
   */
  async list(selector?: Selector): Promise<PagedResponse<Campaign>> {
    const orgId = this.client.getOrgId();
    const url = `/campaigns`;

    if (selector) {
      return this.client.post<PagedResponse<Campaign>>(url, {
        selector,
      });
    }

    return this.client.get<PagedResponse<Campaign>>(url);
  }

  /**
   * Get a specific campaign by ID
   */
  async get(campaignId: number): Promise<Campaign> {
    const url = `/campaigns/${campaignId}`;
    const response = await this.client.get<{ data: Campaign }>(url);
    return response.data;
  }

  /**
   * Create a new campaign
   */
  async create(campaign: Campaign): Promise<Campaign> {
    const url = `/campaigns`;
    const response = await this.client.post<{ data: Campaign }>(url, campaign);
    return response.data;
  }

  /**
   * Update an existing campaign
   */
  async update(campaignId: number, campaign: Partial<Campaign>): Promise<Campaign> {
    const url = `/campaigns/${campaignId}`;
    const response = await this.client.put<{ data: Campaign }>(url, campaign);
    return response.data;
  }

  /**
   * Delete a campaign
   */
  async delete(campaignId: number): Promise<void> {
    const url = `/campaigns/${campaignId}`;
    await this.client.delete(url);
  }

  /**
   * Find campaigns by name
   */
  async findByName(name: string): Promise<Campaign[]> {
    const selector: Selector = {
      conditions: [
        {
          field: 'name',
          operator: 'CONTAINS',
          values: [name],
        },
      ],
    };

    const response = await this.list(selector);
    return response.data;
  }
}
