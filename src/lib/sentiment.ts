import { envConfig } from "@/config/env";

export interface ISentimentEvent {
  sourceType?: string;
  sourceId?: string;
  text?: string;
  status?: string;
  createdAt?: string;
  metadata?: { slug?: string; reaction?: string };
  analysis?: { overallLabel?: string };
}

const belongs = (event: ISentimentEvent, slug: string) =>
  event.metadata?.slug === slug || (event.sourceId ?? "").startsWith(`${slug}:`);

export const loadArticleSentiment = async (slug: string): Promise<ISentimentEvent[]> => {
  try {
    const found: ISentimentEvent[] = [];
    let page = 1;
    let totalPages = 1;

    while (page <= totalPages && page <= 3) {
      const url = new URL(`${envConfig.apiBaseUrl}/sentiment/events`);
      url.searchParams.set("website", envConfig.targetWebsite);
      url.searchParams.set("status", "completed");
      url.searchParams.set("limit", "100");
      url.searchParams.set("page", String(page));

      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) break;

      const body: unknown = await response.json();
      if (typeof body !== "object" || body === null) break;
      const record = body as { events?: unknown; totalPages?: number };
      const rows = Array.isArray(record.events)
        ? record.events.filter((item): item is ISentimentEvent => typeof item === "object" && item !== null)
        : [];
      found.push(...rows.filter((event) => belongs(event, slug)));
      totalPages = typeof record.totalPages === "number" ? record.totalPages : page;
      page += 1;
    }

    return found;
  } catch {
    return [];
  }
};
