# china-shopping-link-parser

Zero-dependency ESM + TypeScript utility to parse and normalize **Taobao**, **Tmall**, **Weidian**, **1688**, and cross-border shopping-agent product URLs into canonical `(platform, itemId, canonicalUrl)` records.

## Why

Links shared in cross-border shopping communities are often wrapped inside shopping-agent URLs, hash routes, or tracking parameters. Normalizing them client-side makes it straightforward to deduplicate items, look up warehouse inspection (QC) history, or compare platform pricing without sending full host URLs to a backend.

## Usage

```js
import { parseProductLink } from '@qcradar/china-shopping-link-parser';

parseProductLink('https://www.superbuy.com/en/page/buy/?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7281920341');
// -> {
//   platform: 'weidian',
//   itemId: '7281920341',
//   canonicalUrl: 'https://weidian.com/item.html?itemID=7281920341',
//   agentSlug: 'superbuy'
// }
```

## Supported Formats

- **Direct marketplaces**: Taobao (`item.taobao.com`, `world.taobao.com`, `h5.m.taobao.com`), Tmall (`detail.tmall.com`, `detail.tmall.hk`), Weidian (`weidian.com`, `*.weidian.com`), 1688 (`detail.1688.com`, `m.1688.com`)
- **Shopping-agent wrappers**:
  - Encoded `url` / `productLink` / `itemUrl` / `goodsUrl` query or hash parameters (e.g., Superbuy, Sugargoo, KakoBuy, AllChinaBuy, LoongBuy)
  - Query `id` + `platform`/`source`/`shop_type`/`tp` formats (e.g., CNFans, ACBuy, Mulebuy, JoyAGoo, Hoobuy, LitBuy)
  - Path-based formats (e.g., OopBuy `/product/<platform>/<id>`, CSSBuy `/item-micro-<id>.html`)

## Limitations

- Short share URLs (e.g., `e.tb.cn`, `m.tb.cn`) require an HTTP redirect lookup and are intentionally excluded from this offline/local parser.
- Only numeric marketplace item IDs (5–22 digits) are accepted.

## Related Live Tools

This parser reflects the URL normalization rules used across QCRadar's live cross-border shopping tools:

- **[Live Web Demo — Shopping Agent Link Converter](https://qcradar.com/link-converter)** — Convert wrapped agent URLs (including legacy [Pandabuy links](https://qcradar.com/link-converter/pandabuy)) into clean raw Weidian, Taobao & 1688 links or bulk-convert up to 100 links with CSV export
- **[QCRadar QC Photo Finder](https://qcradar.com/qc)** — Search warehouse inspection photos by Taobao, Weidian, 1688, or shopping-agent link
- **[Verified Agent Spreadsheets](https://qcradar.com/spreadsheet)** — Compare FX spreads, service fees, and warehouse storage windows across 30+ agents
- **[International Shipping Estimator](https://qcradar.com/shipping-cost)** — Compare real carrier quotes and volumetric weight rules across 11 destination countries
- **[Haul Planner & Volumetric Weight Calculator](https://qcradar.com/haul-planner)** — Estimate multi-item parcel actual vs. volumetric weight across 36 categories
- **Featured Agent Profiles**: [KakoBuy](https://qcradar.com/kakobuy-spreadsheet) · [OopBuy](https://qcradar.com/oopbuy-spreadsheet) · [LitBuy](https://qcradar.com/litbuy-spreadsheet) · [USFans](https://qcradar.com/usfans-spreadsheet) · [Sugargoo](https://qcradar.com/sugargoo-spreadsheet) · [Boonbuy](https://qcradar.com/boonbuy-spreadsheet)
- **[Open Documentation](https://qcradar.github.io/qc-finder-architecture.html)** — Privacy architecture and local link-resolution design notes
- **Official Browser Extensions**: [Chrome Web Store](https://chromewebstore.google.com/detail/qcradar-qc-finder-%E2%80%94-qc-ph/enoklfaobjnbgmjpkofcpfkdkcfpenne) · [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/qcradar-qc-finder-%E2%80%94-qc-ph/nimijaiopcjkgdaandemhachfngonapa) · [Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/qcradar-qc-finder/)

## Testing

```sh
node --test test/index.test.mjs
```

## License

MIT
