# Malee Coco 1000 ml – Promo Analysis (v3)

Static dashboard (no backend). Open `index.html` through any static web server (e.g. `python3 -m http.server`) or GitHub Pages.
EN / ไทย toggle at the top right.

## Contents
- `index.html`, `assets/` (styles.css reused from the Top-SKU tracker, app.js, i18n.js)
- `data/coco_data.js` – embedded data used by the page (windows, daily series, default competitors, metadata)
- `data/coco_1000_promo.csv` – cleaned promo windows (one row per Actual row in the file, with flags)
- `data/coco_1000_daily.csv` – daily price series per retailer + channel + brand + pack (ends 8 Oct 2026)
- `data/coco_1000_bands.csv` – provisional index band per retailer + channel + pack + competitor
- `data/coco_1000_zones_default.csv` – daily index, zone and reason vs each lane's default main competitor
- `assets/packshots/` – 240 px webp packshots (placeholder.svg for brands without one)

## Source and rules (summary – full text in the "Data & method" tab)
- Source: internal MT promotion file extract (import dates up to 8 Oct 2026). The raw file is **not** included.
- Scope: Product Group = Coco, 1000 ml (single, x2, x3), every account and format in the file. Malee "All" = Green + Namhom.
- Status = Actual and start ≤ 8 Oct 2026 (file extract date) only. Plan / Cancel rows dropped (counted only). Brochure, display,
  order-loading, file path and remark columns are not exported (remark is only used to detect tourist deals).
- Unit price: Price Off / Lock / Knock / 7-day / member = Tier 1 detail; N-for = detail ÷ N (implied; on multipacks a
  detail ≤ pack RSP is read as the per-pack price); slab = per-pack price; Buy X get Y = RSP × X ÷ (X+Y) (implied);
  multipacks ÷ bottles; per 100 ml = per bottle ÷ 10. Stamps / gifts / points / basket discounts = no unit cut.
- Data ends 8 Oct 2026 (last import date); nothing is carried past it.
- Off-promo days: last clean RSP for the same retailer + channel + brand + pack. A line is present within 365 days of any of its rows (before or after, flagged-RSP rows included); RSP = last clean RSP ended ≤365 days ago, else the nearest clean RSP after (≤365 days). Series are built over the full history, then clipped.
- Index band (provisional, derived from regular prices until Marketing sets a target): baseline = median Malee÷competitor
  RSP index per 100 ml over the SELECTED dates in the page (clean RSPs only; full history if < 30 shared days), band = ±5 pts.
  `coco_1000_bands.csv` / `coco_1000_zones_default.csv` are the 12-month reference (9 Oct 2025 – 8 Oct 2026).
  Every day with both prices is classified in band / too expensive / too cheap (light ≤5 pts outside, dark >5) with a reason.
- Anomalies (blank / out-of-band / out-of-line RSP, promo price above RSP or under half of it, carton prices, bad dates,
  windows > 120 days) are excluded from the index and the carry-forward and listed in the Anomalies tab.
- Tourist-only deals: own label, excluded from the index unless "Include tourist deals" is ticked.
- Default competitor per retailer + channel + pack: highest Jaccard overlap of promo days with Malee over the last
  12 months of the file (9 Oct 2025 – 8 Oct 2026); full history if nothing overlaps. Switchable in the filter.

## Rebuild
`python3 /workspace/coco-promo-build/etl.py` (needs the raw xlsx at /workspace/private-mt-promo/mt_promo.xlsx).
Adding 330 / 350 ml later: widen the size filter in the ETL; every record already carries `size_ml` and `pack_type`.

## v4 (Big Boss review fixes)
- Overview opens with a **Verdict**: headline, recommended actions per lane (ACT = pricier than target on ≥50% of comparable days; WATCH = 35–49%), each with a data-driven "why" and "action". No owner/date column. All text is computed per lane from the daily zones (reasons, competitor mechanic active on those days, list-price changes in the selected dates).
- Labels: "Target band (provisional)", "Pricier than target", "Cheaper than target" (EN/TH). Each lane headline shows its main reason.
- The blended "days in band" card is removed. Lane table sorted by share of days pricier than target; shares use largest-remainder rounding so each lane sums to 100%.
- Limits banner: flavors tagged All; data ends 8 Oct 2026; off-promo prices inferred (carry-forward RSP); provisional band; no sell-out data / days not sales-weighted.
- Filters live in a collapsible panel (with a one-line summary); alerts show the top 3, rest expandable.
- Default competitor: best promo-calendar match (Jaccard, last 12 months) per retailer + channel + pack. If that lane has zero promo-day overlap with Malee, the competitor with the most listed (priced) days in the same lane is used (ties: more promo rows in the 12 months), labelled "fallback (no promo overlap)".

## v5 (Big Boss v4 re-check fixes)
- English plurals handled everywhere ("1 lane", "3 lanes", "17 retailer-channels", "1 window").
- Verdict block carries a one-line note: target band is provisional, derived from Malee's usual regular-price gap, not set by Marketing (EN/TH).
- One definition of "on promo" = **price cut** (that day's unit price below RSP; multi-buy and buy-X-get-Y count at their implied per-bottle price). All "% of days" stats (verdict, cards, lane table, calendar summary, scorecard, alerts) use it. Reasons renamed ("Competitor cut price, Malee didn't", "Both cut price, Malee shallower", ...). Gifts, stamps and premiums still appear on the calendar with their own label but are not price cuts. The default-competitor match still uses the full promo calendar (all mechanics).
- Thai typo fixed (กรอบเส้นประสีม่วง); footer reads "Recommendations are analysis, not established fact."
- Verdict order: headline → band note → action cards (Tops first) → summary line; the limits banner follows the verdict.

## v6
- Default competitor ("best calendar match") = highest Jaccard overlap of **price-cut days** (same definition as v5) per retailer + channel + pack over the last 12 months; zero-overlap fallback rule unchanged. Only Tops Daily · CVS changed (UFC → Coco Max).

## v7
- Verdict is a strategic read of the historical file: "Strategic takeaways" with a per-lane pattern and strategy question (no price-point actions, no ACT/WATCH). Tags: "Pricier than target most of the year" (≥50% of comparable days above band), "Mostly within target" (≥50% within), otherwise "Mixed". Lane types: promo problem (list price at parity vs the average competitor, competitors cut more often/deeper), competitor-specific gap (pricier vs main competitor ≥35% but <35% vs the average competitor), list-price problem (regular index vs average ≥104 and average index ≥106). Note: day-to-day actions will come with online monitoring.
- Scorecard: Malee vs the simple average of all competitors per lane, coloured with the approved cut-offs (cut-days gap ≥+5/−8..+5/<−8; depth gap ≥0/−5..0/<−5; windows ratio ≥1.25/0.75–1.25/<0.75; regular index <102.5/102.5–104/≥104; average index <104/104–106/≥106; pricier vs average <15%/15–35%/≥35%). "few competitors" when ≤2. Mechanic uncoloured.
- Price & index: weekly average index vs the main competitor over the shaded target band; out-of-band weeks shaded and marked, hover shows the main reason.
- Mechanic mix: per-brand most-used mechanics as % of promo days (retailer × day).

## v7.1
- Mechanic mix: removed the written per-brand summary. Labels now sit on the bars: the biggest mechanic shows "NN% Name", and other mechanics at ≥20% get a smaller label. On phones the smaller labels show the % only. EN+TH.
- Data & method: added EN+TH sections on the price-cut definition and best match, the strategic takeaway tags and problem types, the scorecard vs the average competitor (metrics, G/A/R cut-offs and direction, "few competitors" tag), the weekly index line, and the mechanic-mix labels.

## v7.2
- Retailer logos (assets/logos/*.png, 64 px high, transparent PNG) next to retailer names in strategic takeaway cards, alerts, scorecard rows, lane table, calendar lanes, price & index charts, anomaly/data tables, and beside the Retailer filter. A text badge (first letters) shows automatically if a logo file fails to load.
- Switching tabs now scrolls to the top of the page.

### Logo sources (retrieved 30 Nov 2026)
| Retailer in file | Logo | Source |
|---|---|---|
| Tops, Tops Daily | Tops | Official: https://www.tops.co.th/images/svg/logo/tops.svg (no separate Tops Daily logo found; Tops logo reused) |
| Lotus's, Lotus's Go Fresh | Lotus's | Official: https://o2o-static.lotuss.com/media/logo/lotus-logo-header.svg (white wordmark, placed on Lotus's site header teal #00AEA7; Go Fresh uses the Lotus's logo) |
| 7-Eleven (CPALL) | 7-Eleven | Official: https://www.7eleven.co.th/static/imgs/711-logo-2026.svg |
| Makro | makro | Official: https://www.makro.co.th/makro-2023/th/assets/logo-no-bg.webp |
| CJ Express | CJ MORE | Official: https://www.cjmore.co.th/img/logo.svg (cjexpress.co.th now redirects to CJ MORE) |
| The Mall | The Mall Lifestore | Official: https://themalllifestore.com/img/design/site-logo.svg (themall.co.th redirects here) |
| Foodland | Foodland | Official: https://www.foodland.co.th/img/logo.png |
| CFW (Central Food Wholesale) | GO Wholesale | Official: https://www.gowholesale.co.th/logo@2x.webp |
| PT | PT (PTG Energy) | Official: https://www.ptgenergy.co.th/images/logo.png |
| Big C | Big C | Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Big_C_Logo.svg (bigc.co.th blocked automated access with a Cloudflare check) |
| Big C Mini | Big C mini | Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Big_C_mini_logo.webp (same reason) |
| Villa | Villa Market | Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Villa_Market_Logo.svg (villamarket.com refused connections) |
| Max Valu | MaxValu | Wikimedia Commons: https://commons.wikimedia.org/wiki/File:MaxValu_logo_(2nd).svg (maxvalu.co.th unreachable; aeonthailand.co.th shows no MaxValu logo) |
| Jiffy | Jiffy | Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Jiffy_Logo.svg (official pttrm.com has no logo file) |
Logos are trademarks of their owners and are used only to identify retailers in this internal analysis.

## v7.3
- Price & index: each lane chart header shows Malee's and the selected competitor's packshots side by side. Under each is the latest clean RSP in the selected dates (regular shelf price, anomalies excluded, per bottle) and the price per 100 ml. If the RSP changed within the dates, a note shows the latest change ("RSP ฿74 → ฿79 on 1 Aug 2026") plus a count of earlier changes. Updates with the competitor, pack and date filters. EN+TH.
- Brands without a packshot (Chaokoh, Koh Coconut) get a dashed placeholder labelled "No packshot". Neither is a default competitor today; they appear only if picked as the competitor where available.

## v7.4 (QA fixes)
- Verdict sentence follows the selected range (3M / 6M / 12M / All / custom) with dates; "Data as of 8 Oct 2026" chip; 3-letter EN months.
- Every number is labelled with its baseline (main competitor vs average of competitors; regular-price index vs average index). A reconciliation note sits in the verdict, the scorecard and the table.
- By-retailer table: 6 key columns by default plus a "Show all columns" toggle; "Promo overlap NN%" badge (Jaccard of price-cut days, hidden when there is no match); header tooltips and glossary (EN + TH).
- New "Often pricier" tag (35–49% of days), so tags, problem lists and counts agree for every preset.
- Thai mode: anomaly texts, mechanic names, channels and variants are translated; มะลิ is used throughout TH. Some raw source detail text (e.g. SKU codes like NH / CZY / Chabaa) stays as in the file.
- Calendar tooltip hides on scroll, mouseleave and blur, and shows the lane in a header.
- Mechanic mix: brand-dot legend, depth chart axis titles and an n note.
- Mobile: tabs wrap to two rows and the filter summary wraps.
- The Overview ignores the mechanic and tourist filters (a note says which tabs they apply to).

### Cache busting
Local assets load with `?v=7.5` (was `?v=7.4` in v7.4) (styles.css, coco_data.js, i18n.js, app.js and the CSV links in `index.html`). app.js reads the version from its own `<script src="assets/app.js?v=…">` and appends it to the logo and packshot URLs. To publish a new version, replace every `?v=7.5` in `index.html` with the new version (e.g. `?v=7.6`). Nothing else needs to change.

## v7.5 (number check fixes, from Checky's v7.4 ledger)
- ETL: when a row's promo price is excluded (e.g. carton price) but its RSP is plausible, the RSP is kept as the list price (7-Eleven Delivery Malee pre-order row 9001, ฿79 from 24 Sep 2026).
- ETL bands CSV: baht edges now use the page's formula: competitor median RSP per bottle × (baseline rounded to 1 dp ± 5) ÷ 100.
- Overlapping windows with different RSPs: on shared days the window that started last wins; same start → higher list price (Foodland UFC ฿75). After the windows end, the RSP last in force is carried forward (ETL fix: Foodland UFC ฿72, not ฿75, on 29–30 Apr and 30 Sep–8 Oct 2026).
- RSP out of line: compared with the median of 3 previous and 3 next clean RSPs, so a run of up to 2 equal odd RSPs is flagged as a block (77 flagged rows; 75 on a strict row-by-row reading).
- Depth chart counts main-competitor windows only in lanes where Malee is sold.
- Gaps in pts are computed from the rounded values shown; "Malee made no price cuts" when Malee has no cuts.
- Duplicate label: "Same retailer, pack, dates, RSP and mechanic: counted once". Missing-size rows show "Size missing".
- Cut-off: rows starting after 8 Oct 2026 (file extract date) are dropped.
- Cache version bumped to `?v=7.5`.
