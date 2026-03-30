export type EnrichAnythingStat = {
  value: string | number;
  label: string;
  note: string;
};

export type EnrichAnythingChartRow = {
  label: string;
  value: number;
  note: string;
};

export type EnrichAnythingSampleRow = {
  company?: string;
  location?: string;
  signal?: string;
  gap?: string;
  whyNow?: string;
  [key: string]: unknown;
};

export type PublicMarketResponse = {
  slug: string;
  title: string;
  live: boolean;
  rowCount: number;
  collectionTarget: number;
  tableId: string;
  dataSource: string;
  dataNote: string;
  lastStatus: string;
  lastSuccessAt: string;
  stats: EnrichAnythingStat[];
  sampleRows: EnrichAnythingSampleRow[];
};

export type PublicReportResponse = {
  slug: string;
  live: boolean;
  rowCount: number;
  dataSource: string;
  dataNote: string;
  lastStatus: string;
  lastSuccessAt: string;
  contextLine: string;
  citationText: string;
  stats: EnrichAnythingStat[];
  chartRows: EnrichAnythingChartRow[];
  sampleRows: EnrichAnythingSampleRow[];
};

export type EnrichAnythingClientOptions = {
  baseUrl?: string;
  fetch?: typeof fetch;
};

export class EnrichAnythingError extends Error {
  status: number | null;
  body: unknown;
  constructor(message: string, options?: { status?: number | null; body?: unknown });
}

export class EnrichAnythingClient {
  constructor(options?: EnrichAnythingClientOptions);
  getMarket(slug: string): Promise<PublicMarketResponse>;
  getReport(slug: string): Promise<PublicReportResponse>;
}

export function getPublicMarket(
  slug: string,
  options?: EnrichAnythingClientOptions,
): Promise<PublicMarketResponse>;

export function getPublicReport(
  slug: string,
  options?: EnrichAnythingClientOptions,
): Promise<PublicReportResponse>;
