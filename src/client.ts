import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { OAuth2Manager } from './auth/oauth';
import { AppleAdsConfig, ACLsResponse } from './types';

/**
 * Base HTTP Client for Apple Search Ads API
 */
export class AppleAdsClient {
  private config: AppleAdsConfig;
  private oauth: OAuth2Manager;
  private httpClient: AxiosInstance;
  private readonly baseURL = 'https://api.searchads.apple.com/api/v5';
  private cachedOrgId?: string;

  constructor(config: AppleAdsConfig) {
    this.config = config;
    this.oauth = new OAuth2Manager(config);

    this.httpClient = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to inject auth token
    this.httpClient.interceptors.request.use(
      async (config) => {
        const token = await this.oauth.getAccessToken();
        config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor for error handling
    this.httpClient.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          const apiError = error.response.data;
          throw new Error(
            `Apple Ads API Error: ${JSON.stringify(apiError, null, 2)}`
          );
        }
        throw error;
      }
    );
  }

  /**
   * Fetch organization ID from ACLs endpoint
   */
  private async fetchOrgId(): Promise<string> {
    try {
      const response = await this.get<ACLsResponse>('/acls');

      if (!response.data || response.data.length === 0) {
        throw new Error('No organizations found in ACLs response');
      }

      // Use the first organization by default
      const orgId = response.data[0].orgId.toString();
      this.cachedOrgId = orgId;

      return orgId;
    } catch (error) {
      throw new Error(
        `Failed to fetch organization ID: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  /**
   * Get organization ID (use configured, cached, or fetch from API)
   */
  async getOrgId(): Promise<string> {
    // If orgId is provided in config, use it
    if (this.config.orgId) {
      return this.config.orgId;
    }

    // If already cached, return cached value
    if (this.cachedOrgId) {
      return this.cachedOrgId;
    }

    // Otherwise, fetch from API
    return await this.fetchOrgId();
  }

  /**
   * Make a GET request
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.httpClient.get<T>(url, config);
    return response.data;
  }

  /**
   * Make a POST request
   */
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.httpClient.post<T>(url, data, config);
    return response.data;
  }

  /**
   * Make a PUT request
   */
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.httpClient.put<T>(url, data, config);
    return response.data;
  }

  /**
   * Make a DELETE request
   */
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.httpClient.delete<T>(url, config);
    return response.data;
  }

  /**
   * Clear OAuth credentials
   */
  clearAuth(): void {
    this.oauth.clearCredentials();
  }
}
