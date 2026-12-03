export type MarketplacePlatform = 'taobao' | 'weidian' | '1688';

export interface ParsedProductLink {
  platform: MarketplacePlatform;
  itemId: string;
  canonicalUrl: string;
  agentSlug?: string;
}

export function normalizePlatform(raw: string | null | undefined): MarketplacePlatform | null;
export function canonicalProductUrl(platform: MarketplacePlatform, itemId: string): string;
export function parseProductLink(input: string): ParsedProductLink | null;
