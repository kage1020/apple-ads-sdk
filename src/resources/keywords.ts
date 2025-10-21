import { AppleAdsClient } from '../client';
import { Keyword, NegativeKeyword, Selector, PagedResponse } from '../types';

/**
 * Keyword Management Resource
 */
export class KeywordsResource {
  private client: AppleAdsClient;

  constructor(client: AppleAdsClient) {
    this.client = client;
  }

  /**
   * Get all keywords for an ad group
   */
  async list(
    campaignId: number,
    adGroupId: number,
    selector?: Selector
  ): Promise<PagedResponse<Keyword>> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}/targetingkeywords`;

    if (selector) {
      return this.client.post<PagedResponse<Keyword>>(url + '/find', {
        selector,
      });
    }

    return this.client.get<PagedResponse<Keyword>>(url);
  }

  /**
   * Get a specific keyword by ID
   */
  async get(campaignId: number, adGroupId: number, keywordId: number): Promise<Keyword> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}/targetingkeywords/${keywordId}`;
    const response = await this.client.get<{ data: Keyword }>(url);
    return response.data;
  }

  /**
   * Create keywords in bulk
   */
  async createBulk(
    campaignId: number,
    adGroupId: number,
    keywords: Keyword[]
  ): Promise<Keyword[]> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}/targetingkeywords/bulk`;
    const response = await this.client.post<{ data: Keyword[] }>(url, keywords);
    return response.data;
  }

  /**
   * Create a single keyword
   */
  async create(campaignId: number, adGroupId: number, keyword: Keyword): Promise<Keyword> {
    const keywords = await this.createBulk(campaignId, adGroupId, [keyword]);
    return keywords[0];
  }

  /**
   * Update a keyword
   */
  async update(
    campaignId: number,
    adGroupId: number,
    keywordId: number,
    keyword: Partial<Keyword>
  ): Promise<Keyword> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}/targetingkeywords/${keywordId}`;
    const response = await this.client.put<{ data: Keyword }>(url, keyword);
    return response.data;
  }

  /**
   * Delete a keyword
   */
  async delete(campaignId: number, adGroupId: number, keywordId: number): Promise<void> {
    const url = `/campaigns/${campaignId}/adgroups/${adGroupId}/targetingkeywords/${keywordId}`;
    await this.client.delete(url);
  }

  /**
   * Get all negative keywords for a campaign
   */
  async listNegative(
    campaignId: number,
    selector?: Selector
  ): Promise<PagedResponse<NegativeKeyword>> {
    const url = `/campaigns/${campaignId}/negativekeywords`;

    if (selector) {
      return this.client.post<PagedResponse<NegativeKeyword>>(url + '/find', {
        selector,
      });
    }

    return this.client.get<PagedResponse<NegativeKeyword>>(url);
  }

  /**
   * Create negative keywords in bulk
   */
  async createNegativeBulk(
    campaignId: number,
    keywords: NegativeKeyword[]
  ): Promise<NegativeKeyword[]> {
    const url = `/campaigns/${campaignId}/negativekeywords/bulk`;
    const response = await this.client.post<{ data: NegativeKeyword[] }>(url, keywords);
    return response.data;
  }

  /**
   * Create a single negative keyword
   */
  async createNegative(
    campaignId: number,
    keyword: NegativeKeyword
  ): Promise<NegativeKeyword> {
    const keywords = await this.createNegativeBulk(campaignId, [keyword]);
    return keywords[0];
  }

  /**
   * Update a negative keyword
   */
  async updateNegative(
    campaignId: number,
    keywordId: number,
    keyword: Partial<NegativeKeyword>
  ): Promise<NegativeKeyword> {
    const url = `/campaigns/${campaignId}/negativekeywords/${keywordId}`;
    const response = await this.client.put<{ data: NegativeKeyword }>(url, keyword);
    return response.data;
  }

  /**
   * Delete a negative keyword
   */
  async deleteNegative(campaignId: number, keywordId: number): Promise<void> {
    const url = `/campaigns/${campaignId}/negativekeywords/${keywordId}`;
    await this.client.delete(url);
  }
}
