import { AppleAdsClient } from '../client';
import { ReportingRequest, ReportingResponse } from '../types';

/**
 * Reporting Resource
 */
export class ReportsResource {
  private client: AppleAdsClient;

  constructor(client: AppleAdsClient) {
    this.client = client;
  }

  /**
   * Get campaign-level reports
   */
  async getCampaignReports(
    campaignId: number,
    request: ReportingRequest
  ): Promise<ReportingResponse> {
    const url = `/reports/campaigns/${campaignId}`;
    return this.client.post<ReportingResponse>(url, request);
  }

  /**
   * Get ad group-level reports
   */
  async getAdGroupReports(
    campaignId: number,
    request: ReportingRequest
  ): Promise<ReportingResponse> {
    const url = `/reports/campaigns/${campaignId}/adgroups`;
    return this.client.post<ReportingResponse>(url, request);
  }

  /**
   * Get keyword-level reports
   */
  async getKeywordReports(
    campaignId: number,
    request: ReportingRequest
  ): Promise<ReportingResponse> {
    const url = `/reports/campaigns/${campaignId}/keywords`;
    return this.client.post<ReportingResponse>(url, request);
  }

  /**
   * Get search terms reports
   */
  async getSearchTermReports(
    campaignId: number,
    request: ReportingRequest
  ): Promise<ReportingResponse> {
    const url = `/reports/campaigns/${campaignId}/searchterms`;
    return this.client.post<ReportingResponse>(url, request);
  }

  /**
   * Get creative set reports
   */
  async getCreativeSetReports(
    campaignId: number,
    request: ReportingRequest
  ): Promise<ReportingResponse> {
    const url = `/reports/campaigns/${campaignId}/creativesets`;
    return this.client.post<ReportingResponse>(url, request);
  }

  /**
   * Get all campaigns reports for an organization
   */
  async getAllCampaignsReports(request: ReportingRequest): Promise<ReportingResponse> {
    const url = `/reports/campaigns`;
    return this.client.post<ReportingResponse>(url, request);
  }

  /**
   * Helper method to create a basic reporting request
   */
  createReportingRequest(
    startTime: string,
    endTime: string,
    granularity?: string
  ): ReportingRequest {
    return {
      startTime,
      endTime,
      granularity: granularity as any,
      returnRowTotals: true,
      returnRecordsWithNoMetrics: true,
      returnGrandTotals: true,
    };
  }
}
