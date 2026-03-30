const DEFAULT_BASE_URL = "https://www.enrichanything.com";

export class EnrichAnythingError extends Error {
  constructor(message, { status = null, body = null } = {}) {
    super(message);
    this.name = "EnrichAnythingError";
    this.status = status;
    this.body = body;
  }
}

export class EnrichAnythingClient {
  constructor({ baseUrl = DEFAULT_BASE_URL, fetch: fetchImpl = globalThis.fetch } = {}) {
    if (typeof fetchImpl !== "function") {
      throw new TypeError("A fetch implementation is required. Use Node 18+ or pass one in.");
    }

    this.baseUrl = stripTrailingSlash(baseUrl);
    this.fetch = fetchImpl;
  }

  async getMarket(slug) {
    return this.#request("/api/public-market", slug);
  }

  async getReport(slug) {
    return this.#request("/api/public-report", slug);
  }

  async #request(path, slug) {
    const normalizedSlug = normalizeSlug(slug);
    const url = new URL(path, `${this.baseUrl}/`);
    url.searchParams.set("slug", normalizedSlug);

    const response = await this.fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
      },
    });

    const text = await response.text();
    const payload = text ? safeJsonParse(text) : null;

    if (!response.ok) {
      throw new EnrichAnythingError(
        `EnrichAnything request failed with status ${response.status}.`,
        {
          status: response.status,
          body: payload ?? text,
        },
      );
    }

    return payload;
  }
}

export function getPublicMarket(slug, options) {
  return new EnrichAnythingClient(options).getMarket(slug);
}

export function getPublicReport(slug, options) {
  return new EnrichAnythingClient(options).getReport(slug);
}

function normalizeSlug(slug) {
  if (typeof slug !== "string" || !slug.trim()) {
    throw new TypeError("Expected slug to be a non-empty string.");
  }

  return slug.trim();
}

function stripTrailingSlash(value) {
  return String(value || DEFAULT_BASE_URL).replace(/\/+$/, "");
}

function safeJsonParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
