# Malee Coco – Promo Analysis (1000 ml, 350 ml and 330 ml, v10.0 preview)

Static dashboard (no backend). Open `index.html` through any static web server (e.g. `python3 -m http.server`) or GitHub Pages.
EN / ไทย toggle at the top right.

## Contents
- `index.html`, `assets/` (styles.css reused from the Top-SKU tracker, app.js, i18n.js)
- `data/coco_data.js` – embedded data used by the page (windows, daily series, default competitors, metadata)
- `data/coco_1000_promo.csv` – cleaned promo windows (one row per Actual row in the file, with flags)
- `data/coco_1000_daily.csv` – daily price series per retailer + channel + brand + pack (ends 8 Oct 2026)
- `data/coco_1000_bands.csv` – provisional index band per retailer + channel + pack + competitor
- `data/coco_1000_zones_default.csv` – daily index, zone and reason vs each lane's default main competitor
- `data/coco_350_*.csv` / `data/coco_data_350.js` – the 350 ml view (same four CSVs + payload)
- `data/coco_330_*.csv` / `data/coco_data_330.js` – the 330 ml view
- `data/competitor_match.csv` – the match table that decides which competitor SKU appears under which Malee size (also shown on the Competitor match tab)
- `assets/packshots/` – 240 px webp packshots (placeholder.svg / "No packshot" for brands without one)

## Source and rules (summary – full text in the "Data & method" tab)
- Source: internal MT promotion file extract (import dates up to 8 Oct 2026). The raw file is **not** included.
- Scope: Product Group = Coco. 1000 ml (single, x2, x3) as before. 350 ml and 330 ml follow the Competitor match table (like packs only; different sizes compared per 100 ml). Every account and format in the file. Malee "All" = Green + Namhom.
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
Needs the raw xlsx at `/workspace/private-mt-promo/mt_promo.xlsx` and the match table at `/workspace/coco-promo-build/competitor_match.csv`.
```
SIZE=1000 python3 /workspace/coco-promo-build/etl.py
SIZE=350 python3 /workspace/coco-promo-build/etl.py
SIZE=330 python3 /workspace/coco-promo-build/etl.py
```
The raw xlsx is never copied into the site or the zip. Changing a competitor match means editing the CSV, rebuilding, re-checking every number, and publishing; the page cannot save edits.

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
Local assets load with `?v=10.0` (preview redesign) (styles.css, coco_data.js, i18n.js, app.js and the CSV links in `index.html`). app.js reads the version from its own `<script src="assets/app.js?v=…">` and appends it to the logo and packshot URLs. To publish a new version, replace every `?v=10.0` in `index.html` with the new version (one of them sits inside the size loader script). Nothing else needs to change.

## v10.0 preview (4-tab management UI)
- Four tabs: Overview, Lane Deep-Dive, Mechanics, Data. Size, retailer, channel and dates stay on a sticky filter bar; niche filters sit in More.
- Every figure is still computed in the browser from `data/coco_data.js` (and the 350 / 330 ml files). Data files are unchanged.
- Cache version bumped to `?v=10.0`.

## v10.1 preview (v3 layout + Option B chrome)
- Title is product-agnostic (`Malee's Promotion Analysis` / `วิเคราะห์โปรโมชันมาลี`). Header has a 3 px Malee-orange top edge; tabs and the two-row filter bar share one warm sand band.
- Filters are dynamic dropdowns: Product Group, Flavor, Size, Channel, Account. Dates show `DD MMM YYYY`. Size changes keep compatible filters.
- Overview lists active lanes only, with a quiet note for lanes that have no comparable days. Lane Deep-Dive opens on the clicked lane, or on the worst red lane when opened directly.
- Cache version bumped to `?v=10.1`. Data files are unchanged.

## v10.2 preview (v4 scorecards + single filter bar)
- Mechanic sits in row 2 of the warm sand filter band. Lane Deep-Dive uses a quiet breadcrumb instead of a second white filter bar.
- Overview uses a 3-card executive scorecard. Lane Deep-Dive uses one hairlined scorecard with an inline main-rival picker.
- Returning from Lane Deep-Dive to Overview restores the previous Overview lane list.
- Cache version bumped to `?v=10.2`. Data files are unchanged.

## v10.3 preview (v5 Lane Deep-Dive polish)
- Lane breadcrumb is a read-only `Tops · Super` label. Channel and Account in the top band stay the master filter.
- Promo bars use soft pastel fills. Gift / non-price promos use a dashed outline.
- Over / In / Under weeks get a soft vertical wash. The chart uses one left Y-axis, switched by Index or ฿ / bottle.
- Cache version bumped to `?v=10.3`. Data files are unchanged.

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

## v8.0 (size switch: 1000 ml / 350 ml)
- **Size switch** is the first control in the Filters panel ("Size" / "ขนาด"). The filter summary now starts with the size (e.g. `350 ml · All retailers · …`). Changing it reloads the page with the other data file.
- Size choice order: the `?size=350` or `?size=1000` URL parameter, then the last choice saved in the browser (`localStorage cocoSize`). 1000 ml is the default.
- Data files: `data/coco_data.js` (1000 ml, unchanged from v7.5 apart from the build timestamp) and `data/coco_data_350.js`. CSVs: `data/coco_1000_*.csv` and `data/coco_350_*.csv`. The CSV links switch with the size.
- 350 ml rules are the same as 1000 ml: actual promos only, the same price-cut definition, per-100 ml index, clean RSP, anomaly checks, band = median clean RSP index ± 5 per lane, best calendar match on price-cut days with fallback, zones, scorecard cut-offs and strategic tags.
- **Like-for-like matching (350 ml):** competitor SKUs from 300 to 400 ml with the same bottle count. SKUs that are not 350 ml are shown as separate competitors labelled with their size (e.g. "Chaba 310 ml"). Their prices are converted to a 350 ml equivalent (price × 350 ÷ SKU ml) so the index equals the per-100 ml index; the packshot cards show the real shelf price.
- Competitor SKUs in the 350 ml view: Chaba 350, Chaba 310 ml, Chaba 330 ml, Coco Dee 330 ml, Coco Love 350/310 ml/330 ml, Coco Max 350, Hydaily, if 350, if 330 ml, Magic Farm Fresh, Pick & Peel 300 ml, Thai Coco, UFC.
- Plausible RSP band (350 ml): ฿5.5–11.5 per 100 ml (฿19.25–40.25 for a 350 ml bottle).
- Malee Coco Matcha is a separate product and is excluded: rows labelled Matcha, rows with Selected = "Remark", and unlabelled 2026 rows priced ฿32–40 per bottle. Malee LIPOSOS and competitor chocolate flavours are also excluded.
- Packshots for 350 ml: only Coco Max 350 (`assets/packshots/coco-max-350.webp`, from the SB-3 set). Every other 350 ml card shows the "No packshot" placeholder.
- ETL: `python3 etl.py` (1000 ml) and `SIZE=350 python3 etl.py` (350 ml), run in `/workspace/coco-promo-build/`. The raw xlsx is not part of the site.
- Cache version bumped to `?v=8.0`.

## v8.1 (number check fixes, from Checky's v8.0 ledgers)
- 350 ml: converted 310/330/300 ml prices are stored unrounded (8 decimals) in the data file and rounded only for display. Bands, zones, indexes and baht figures now come from the exact values (e.g. The Mall Super scorecard average index 83.5; Jiffy CVS Coco Love 330 ml band 90.7 (85.7–95.7)).
- ETL order (both sizes): the RSP plausibility test now runs before a promo is rejected as "above RSP". A promo above an out-of-line RSP is kept (row 2464, Tops Daily CVS Coco Max, 2 for 45 = ฿22.50 vs a ฿20 RSP; ฿20 is flagged and the carried ฿25 RSP is used). 1000 ml: no change.
- Data & method: counts and worked examples (duplicates, flagged rows, strict-duplicate blocks, kept examples, overlaps, after-extract rows, end years, other Malee sizes) are computed per size from the data (`meta.method_stats`). The version text and the bands CSV name are generic. Multipacks: per 100 ml = per-bottle price × 100 ÷ SKU ml.
- 350 ml: every converted price shown in baht carries "(350 ml equiv.; shelf ฿X)" / "(เทียบเท่า 350 มล.; ราคาจริงบนชั้นวาง ฿X)". Packshot cards keep the real shelf price.
- No rule changed (conversion, 300–400 ml window, Malee 330/335 exclusion, Matcha rule, "2 for 35" flags, Jiffy CVS coverage, ฿5.5–11.5 band).
- Cache version bumped to `?v=8.1`.

## v8.2 (from Checky's v8.1 re-check)
- Same-start overlaps: the RSP named as carried after both windows now follows the carry-forward rule (latest end, then latest start, then higher RSP) instead of taking the first row on a tie. 350 ml: Big C Hyper Coco Love ฿25 → ฿26 (rows 2293/2294 both run 21 Nov–11 Dec 2024). The method text no longer says "the longer window"; it names the rule and, on a tie, says both windows end on the same day. The daily series already used this rule, so no data changed.
- Bands: one rounding rule for the page and the bands CSV (`rnd()` in app.js = `jround()` in etl.py: snap floating-point noise at 1e-6, then round half up). The ETL now computes bands from the same stored values, in the same order, as the page. Page and CSV agree on all 1,043 band fields (both sizes).
- Cache version bumped to `?v=8.2`.

## v9.0 (table-driven matching, 330 ml view, per 100 ml for different sizes)
- Competitor match is table-driven (`competitor_match.csv`). The 300–400 ml window is gone. Malee 330 ml (aseptic) and Malee 350 ml (PET) each have a confirmed exact-size set, plus pack-type and analyst-rule matches as listed on the Competitor match tab. Pack types are provided by the analyst (1 Dec 2026), not from a public source; Nielsen confirmation is pending.
- Different-size competitors are compared per 100 ml (index = Malee per 100 ml ÷ competitor per 100 ml × 100), like packs only. Labels show the real shelf price and the price per 100 ml; the old "350 ml equiv." wording is gone. Same rounding rule as v8.2 (snap float noise at 1e-6, then round half up).
- Size switch: 1000 ml (default), 350 ml, 330 ml (`?size=330` opens the 330 ml view). The 330 ml record is thin (28 Actual rows in 5 channels; Makro is x3 only and ends January 2025); lanes with no Malee data are hidden. Malee 180 ml has no competitor for now and has no view.
- New "Competitor match" tab (EN/TH) lists every Malee size (330, 350, 180, 1000), the basis, who set it and when, a status badge, and row/channel counts computed from the file. A second section lists excluded brands and brands not in the data. The page cannot save edits.
- Malee 335 ml (one row at The Mall Super, 23 Jul–12 Aug 2026) is treated as a typo for 330 ml [Unverified] and is kept in the 330 ml series.
- 1000 ml matching and numbers are unchanged from v8.2 (aside from the new match payload and the cache version).
- Pending rules, unchanged from v8.2: the Matcha price rule, the ฿5.5–11.5 per 100 ml band, and whether to note or hide Jiffy CVS after 30 Apr 2026.
- Cache version bumped to `?v=9.0`.

## v9.1 (packshots for 350 ml and 330 ml)
- Price-header packshots now appear in the 350 ml and 330 ml views, the same way as in the 1000 ml view. Numbers, match-table statuses and ETL outputs are unchanged from v9.0.
- Malee thumbs come from the analyst's approved Drive packshots: Namhom 1000 / 350, Young 1L / 350 / 330. The 350 ml Malee header shows both lines (Namhom and Young). The 330 ml header shows Young 330 only (no Namhom 330 was in the Drive). The 1000 ml Malee thumbs were refreshed from the same Drive 1000 / 1L files under the existing filenames; the 1000 ml header still shows Namhom first, with both lines in the versus block.
- New 350 ml competitor thumbs: Coco Max 350 (already in v9.0, regenerated to the same 111×240 canvas), if 350, Coco Love 350, Thai Coco 350, and Magic Farm Fresh 250 ml (proposed different-size match). New 330 ml competitor thumbs: if 330, Coco Love 330, Chaba 310 ml, UFC 500 ml.
- Still no public packshot found (card stays "No packshot"): 350 ml — Chaba 350, UFC 350, Magic Farm Fresh 350, Magic Farm Fresh 200/230/240 ml, Nichi 250 ml, Pick & Peel 230/300 ml, คูลคูลเฟรช 280 ml; 330 ml — Chaba 330, Coco Dee 330, Coco Love 310 ml, UFC 250 ml, Tipco 200 ml, Chajing x If 480 ml.
- Sources for every image are in `assets/packshots/SOURCES.md`. Official brand sites first; Lotus's used only as a flagged retailer fallback when the brand site had no clean front-on shot. Public pages only.
- Cache version bumped to `?v=9.1`.
