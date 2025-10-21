import * as crypto from 'crypto';
import axios from 'axios';
import { AppleAdsConfig, OAuth2Credentials } from '../types';

/**
 * OAuth2 Authentication Manager for Apple Search Ads API
 */
export class OAuth2Manager {
  private config: AppleAdsConfig;
  private credentials?: OAuth2Credentials;
  private tokenExpiresAt?: number;

  constructor(config: AppleAdsConfig) {
    this.config = config;
  }

  /**
   * Generate a JWT client secret for authentication
   */
  private generateClientSecret(): string {
    const now = Math.floor(Date.now() / 1000);

    const header = {
      alg: 'ES256',
      kid: this.config.keyId,
    };

    const payload = {
      sub: this.config.clientId,
      aud: 'https://appleid.apple.com',
      iat: now,
      exp: now + 86400 * 180, // 180 days
      iss: this.config.teamId,
    };

    const headerBase64 = Buffer.from(JSON.stringify(header)).toString('base64url');
    const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signatureInput = `${headerBase64}.${payloadBase64}`;

    const sign = crypto.createSign('SHA256');
    sign.update(signatureInput);
    sign.end();

    const signature = sign.sign(
      {
        key: this.config.privateKey,
        format: 'pem',
        type: 'pkcs8',
      },
      'base64url'
    );

    return `${signatureInput}.${signature}`;
  }

  /**
   * Get OAuth2 access token
   */
  async getAccessToken(): Promise<string> {
    // Return existing token if still valid
    if (this.credentials && this.tokenExpiresAt && Date.now() < this.tokenExpiresAt) {
      return this.credentials.access_token;
    }

    // Request new token
    const clientSecret = this.generateClientSecret();

    const params = new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: this.config.clientId,
      client_secret: clientSecret,
      scope: 'searchadsorg',
    });

    try {
      const response = await axios.post<OAuth2Credentials>(
        'https://appleid.apple.com/auth/oauth2/token',
        params.toString(),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      this.credentials = response.data;
      // Set expiration time with 5 minute buffer
      this.tokenExpiresAt = Date.now() + (this.credentials.expires_in - 300) * 1000;

      return this.credentials.access_token;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Failed to obtain access token: ${error.response?.data?.error || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * Clear cached credentials
   */
  clearCredentials(): void {
    this.credentials = undefined;
    this.tokenExpiresAt = undefined;
  }
}
