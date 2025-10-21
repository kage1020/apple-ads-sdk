/**
 * Apple Search Ads API Types
 */

export interface AppleAdsConfig {
  clientId: string;
  teamId: string;
  keyId: string;
  privateKey: string;
  orgId?: string;
}

export interface OAuth2Credentials {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
}

export interface Campaign {
  id?: number;
  orgId?: number;
  name: string;
  budgetAmount?: Money;
  dailyBudgetAmount?: Money;
  adamId: number;
  paymentModel?: PaymentModel;
  locInvoiceDetails?: LOCInvoiceDetails;
  billingEvent?: string;
  budgetOrders?: number[];
  displayStatus?: string;
  servingStatus?: string;
  servingStateReasons?: string[];
  countriesOrRegions?: string[];
  modificationTime?: string;
  totalBudget?: Money;
  deleted?: boolean;
  supplySources?: SupplySource[];
  adChannelType?: AdChannelType;
  status?: CampaignStatus;
  countryOrRegionServingStateReasons?: {
    [country: string]: string[];
  };
}

export interface AdGroup {
  id?: number;
  campaignId?: number;
  orgId?: number;
  name: string;
  cpaGoal?: Money;
  startTime?: string;
  endTime?: string;
  automatedKeywordsOptIn?: boolean;
  defaultBidAmount?: Money;
  defaultCpcBid?: Money;
  displayStatus?: string;
  servingStatus?: string;
  servingStateReasons?: string[];
  modificationTime?: string;
  deleted?: boolean;
  status?: Status;
  pricingModel?: PricingModel;
  targetingDimensions?: TargetingDimensions;
  storefronts?: string[];
}

export interface Keyword {
  id?: number;
  adGroupId?: number;
  campaignId?: number;
  text: string;
  matchType: MatchType;
  status?: Status;
  bidAmount?: Money;
  deleted?: boolean;
  modificationTime?: string;
}

export interface NegativeKeyword {
  id?: number;
  adGroupId?: number;
  campaignId?: number;
  text: string;
  matchType: MatchType;
  status?: Status;
  deleted?: boolean;
  modificationTime?: string;
}

export interface Money {
  amount: string;
  currency: string;
}

export interface ReportingRequest {
  startTime: string;
  endTime: string;
  granularity?: Granularity;
  selector?: Selector;
  groupBy?: GroupBy[];
  timeZone?: TimeZone;
  returnRowTotals?: boolean;
  returnRecordsWithNoMetrics?: boolean;
  returnGrandTotals?: boolean;
}

export interface ReportingResponse {
  row: Row[];
  grandTotals?: GrandTotalsRow;
  reportingDataResponse: {
    row: Row[];
  };
}

export interface Row {
  granularity?: Granularity[];
  total?: KeywordMetrics;
  metadata?: RowMetadata;
  insights?: Insights;
}

export interface GrandTotalsRow {
  total: KeywordMetrics;
  other: boolean;
}

export interface RowMetadata {
  campaignId?: number;
  adGroupId?: number;
  keywordId?: number;
  campaignName?: string;
  adGroupName?: string;
  keyword?: string;
  keywordDisplayStatus?: string;
  deleted?: boolean;
  countryOrRegion?: string;
  adminArea?: string;
  locality?: string;
}

export interface KeywordMetrics {
  impressions?: number;
  taps?: number;
  installs?: number;
  newDownloads?: number;
  redownloads?: number;
  latOnInstalls?: number;
  latOffInstalls?: number;
  conversions?: number;
  avgCPA?: Money;
  avgCPT?: Money;
  localSpend?: Money;
  ttr?: number;
  conversionRate?: number;
}

export interface Insights {
  bidRecommendation?: BidRecommendation;
}

export interface BidRecommendation {
  bidMin?: Money;
  bidMax?: Money;
}

export interface Selector {
  conditions?: Condition[];
  fields?: string[];
  orderBy?: Sorting[];
  pagination?: Pagination;
}

export interface Condition {
  field: string;
  operator: Operator;
  values: string[];
}

export interface Sorting {
  field: string;
  sortOrder: SortOrder;
}

export interface Pagination {
  offset: number;
  limit: number;
}

export interface LOCInvoiceDetails {
  billingContactEmail: string;
  buyerEmail: string;
  buyerName: string;
  clientName: string;
  orderNumber: string;
}

export interface TargetingDimensions {
  age?: {
    included?: AgeRange[];
  };
  gender?: {
    included?: Gender[];
  };
  country?: {
    included?: string[];
  };
  adminArea?: {
    included?: string[];
  };
  locality?: {
    included?: string[];
  };
  appCategories?: {
    included?: number[];
  };
  deviceClass?: {
    included?: DeviceClass[];
  };
  daypart?: {
    userTime?: {
      included?: number[];
    };
  };
  appDownloaders?: {
    included?: string[];
    excluded?: string[];
  };
}

// Enums
export enum PaymentModel {
  PAYG = 'PAYG',
  LOC = 'LOC',
}

export enum SupplySource {
  APPSTORE_SEARCH_RESULTS = 'APPSTORE_SEARCH_RESULTS',
  APPSTORE_SEARCH_TAB = 'APPSTORE_SEARCH_TAB',
  APPSTORE_TODAY_TAB = 'APPSTORE_TODAY_TAB',
}

export enum AdChannelType {
  SEARCH = 'SEARCH',
  DISPLAY = 'DISPLAY',
}

export enum CampaignStatus {
  ENABLED = 'ENABLED',
  PAUSED = 'PAUSED',
}

export enum Status {
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
}

export enum MatchType {
  BROAD = 'BROAD',
  EXACT = 'EXACT',
}

export enum PricingModel {
  CPC = 'CPC',
  CPA = 'CPA',
}

export enum Granularity {
  HOURLY = 'HOURLY',
  DAILY = 'DAILY',
  MONTHLY = 'MONTHLY',
}

export enum GroupBy {
  COUNTRY_OR_REGION = 'countryOrRegion',
  ADMIN_AREA = 'adminArea',
  LOCALITY = 'locality',
}

export enum TimeZone {
  UTC = 'UTC',
  ORTZ = 'ORTZ',
}

export enum Operator {
  EQUALS = 'EQUALS',
  NOT_EQUALS = 'NOT_EQUALS',
  IN = 'IN',
  NOT_IN = 'NOT_IN',
  CONTAINS = 'CONTAINS',
  NOT_CONTAINS = 'NOT_CONTAINS',
  STARTS_WITH = 'STARTS_WITH',
  GREATER_THAN = 'GREATER_THAN',
  LESS_THAN = 'LESS_THAN',
}

export enum SortOrder {
  ASCENDING = 'ASCENDING',
  DESCENDING = 'DESCENDING',
}

export enum AgeRange {
  AGE_18_TO_24 = 'AGE_18_TO_24',
  AGE_25_TO_34 = 'AGE_25_TO_34',
  AGE_35_TO_44 = 'AGE_35_TO_44',
  AGE_45_TO_54 = 'AGE_45_TO_54',
  AGE_55_TO_64 = 'AGE_55_TO_64',
  AGE_65_OR_OLDER = 'AGE_65_OR_OLDER',
}

export enum Gender {
  MALE = 'M',
  FEMALE = 'F',
}

export enum DeviceClass {
  IPHONE = 'IPHONE',
  IPAD = 'IPAD',
}

export interface PagedResponse<T> {
  data: T[];
  pagination?: {
    totalResults: number;
    startIndex: number;
    itemsPerPage: number;
  };
}

export interface ApiError {
  error: {
    errors: Array<{
      messageCode: string;
      message: string;
      field?: string;
    }>;
  };
}

export interface ACL {
  orgId: number;
  orgName: string;
  currency: string;
  paymentModel: PaymentModel;
  roleNames: string[];
  timeZone: string;
}

export interface ACLsResponse {
  data: ACL[];
}
