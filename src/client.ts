import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { OAuth2Manager } from './auth/oauth';
import { AppleAdsConfig } from './types';

/**
 * Base HTTP Client for Apple Search Ads API
 */
export class AppleAdsClient {
  private config: AppleAdsConfig;
  private oauth: OAuth2Manager;
  private httpClient: AxiosInstance;
  private readonly baseURL = 'https://api.searchads.apple.com/api/v5';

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
   * Get organization ID (use configured or default)
   */
  getOrgId(): string {
    if (!this.config.orgId) {
      throw new Error('Organization ID is required. Please provide orgId in config.');
    }
    return this.config.orgId;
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
