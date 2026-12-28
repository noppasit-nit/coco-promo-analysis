window.I18N = {
en: { pkBottle:'bottle',pkMl:'ml',pkChange:'Regular price {a} → {b} on {d}',pkMore:'(earlier changes: {n})',pkStable:'No regular price change in the selected dates',pkNoRsp:'No regular price in the selected dates',pkNoShot:'No packshot',pkTip:'Latest clean regular price (regular shelf price, anomalies excluded) within the selected dates, per bottle and per 100 ml', secMixSub2:'Share of promo windows by mechanic in the selected retailers and dates. The biggest mechanic per brand is labelled; others at 20% or more get a smaller label.',
 vTakeaways:'Strategic takeaways', vHead2:'Over the selected 12 months, Malee was pricier than target most of the year in {n} account(s): {lanes}.', vHeadNone2:'No account was pricier than target for most of the selected period.',
 vPromo:'<b>Promo problem</b> (list price at parity; competitors cut price more often or deeper): {lanes}.', vSpecific:'<b>Competitor-specific gap</b> (pricier mainly vs the main competitor, not the wider field): {lanes}.',
 vList:'<b>List-price problem</b> (mostly within target, but a {lo}–{hi}% list premium over the average competitor): {lanes}.',
 vOnline:'These are strategic takeaways from historical file data. Day-to-day price actions will come with online price monitoring later.',
 vRule2:'Tags: "Pricier than target most of the year" = at least 50% of comparable days above the target band; "Mostly within target" = at least 50% within; otherwise "Mixed". Shares use largest-remainder rounding; days are not sales-weighted. Premiums and field comparisons use the simple average of all competitors in the account.',
 tag_pricey:'Pricier than target most of the year', tag_within:'Mostly within target', tag_mixed:'Mixed through the year',
 type_promo:'Promo problem', type_specific:'Competitor-specific gap', type_list:'List-price problem', pattern:'Pattern', stratQ:'Strategy question',
 patPromo:'List price is at parity with the average competitor (regular index {rsp}), but {c} cut price on {cp} of days vs Malee {mp}, so Malee was pricier than target on {p}% of days.',
 patDeeper:'Competitors\' cuts are also deeper on average ({cd} vs Malee {md}).', patMech:'{c} mostly used {m} (about ฿{u}/bottle).',
 patSpecific:'Pricier than target on {p}% of days vs {c}, but only {pa}% vs the average of {n} competitor(s).',
 patList:'Malee\'s regular price is {x}% above the average of {n} competitor(s) (regular index {rsp}; {avg} including promos). It reads "within target" on {in}% of days only because the target band is anchored to Malee\'s own usual gap.',
 qFreq:'Should Malee match {c}\'s promo frequency at {r}, or accept being pricier on {c}\'s promo days?',
 qDepth:'Should Malee answer {c}\'s {m} (about ฿{u}/bottle) at {r} with deeper cuts, or hold depth and protect margin?',
 qSpecific:'Is {c} the benchmark that matters at {r}, or should Malee price against the wider field?',
 qList:'Is a {x}% list premium at {r} justified by brand pull, or should the list price be reviewed?',
 secKpi2:'Scorecard – Malee vs the average competitor', kpiSub2:'{from} to {to} · {pack} · {n} account(s) · each account compares Malee with the simple average of all competitors listed there.',
 scGood:'Good for Malee', scMid:'Middle', scBad:'Weak for Malee', scBasis:'Basis: Malee vs the simple average of all competitors in the account (selected dates and pack; not sales-weighted). Cut-offs come from the spread across accounts over 12 months. Mechanic is not coloured.',
 scComps:'Competitors', scMech:'Most-used mechanic M / competitors', scCount:'Accounts green / amber / red', pts:'pts', scIdxSub:'Malee ÷ avg comp. × 100', scPrSub:'days above usual gap + 5 pts',
 fewComp:'few competitors', fewTip:'Only {n} competitor(s) in this account, so the average rests on very few brands.',
 sc_gCut:'Price-cut days gap', sc_gDep:'Cut depth gap', sc_rWin:'Promo windows ratio', sc_rsp:'Regular price index', sc_avg:'Average price index', sc_pricier:'Pricier than target (vs avg)',
 scDir_gCut:'higher = better', scDir_gDep:'higher = better', scDir_rWin:'higher = better', scDir_rsp:'lower = better', scDir_avg:'lower = better', scDir_pricier:'lower = better',
 scTip_gCut:'Malee price-cut days % minus competitor average (pts). Green ≥ +5 · amber −8 to +5 · red < −8.', scTip_gDep:'Malee average cut depth minus competitor average (pts; competitors that never cut are left out). Green ≥ 0 · amber −5 to 0 · red < −5.',
 scTip_rWin:'Malee promo windows ÷ competitor average. Green ≥ 1.25 · amber 0.75–1.25 · red < 0.75.', scTip_rsp:'Median of Malee regular price ÷ average competitor regular price × 100. Green < 102.5 · amber 102.5–104 · red ≥ 104.',
 scTip_avg:'Average daily price index vs the average competitor, promo prices included. Green < 104 · amber 104–106 · red ≥ 106.', scTip_pricier:'Share of days when Malee\'s index vs the average competitor is more than 5 pts above its usual regular-price index. Green < 15% · amber 15–35% · red ≥ 35%.',
 secPrice2:'Weekly price index vs the main competitor', secPriceSub2:'Weekly average of Malee\'s daily index (Malee ÷ main competitor per 100 ml × 100) over the shaded target band. Shaded weeks and large dots are outside the band; hover a dot for the week, prices and main reason. Use the filters to switch account or competitor.',
 wkAvg:'Weekly average index', wkPerBottle:'avg per bottle', wkCuts:'Price-cut days: Malee {m}, {b} {c} (of {n} day(s))', wkSum:'{a} of {n} week(s) above the band, {b} below.', wkSumR:'Main reason when above: {r}.',
 wkLine:'Weekly average index', wkAbove:'Week above band', wkBelow:'Week below band', wkParity:'Index 100 (price parity)',
 secMsSub:'The most-used mechanics for each brand, as a share of that brand\'s promo days in the selected retailers and dates (shares can add up to more than 100% when mechanics overlap).', secMixBars:'Share of promo windows by mechanic', msDays:'{n} day(s) on promo (retailer × day)',
 vBandNote:'Target band is provisional: derived from Malee\'s usual regular-price gap to each competitor, not set by Marketing.',
 secVerdict:'Verdict', verdictSub:'{from} to {to} · {pack} · each account vs its main competitor · share of comparable days (both brands priced)',
 vHead:'Malee is pricier than target on most comparable days in {n} account(s): {lanes}.', vHeadNone:'No account is pricier than target on most comparable days in this view.',
 vDriver:'Main driver: {r}.', vOk:'{n} account(s) are mostly within target.', vWatchLine:'On watch: {lanes}.',
 vActions:'Recommended actions', vRule:'Act = pricier than target on ≥50% of comparable days; Watch = 35–49%. Shares use largest-remainder rounding, so each account sums to 100%. Days are not sales-weighted.',
 tagAct:'ACT', tagWatch:'WATCH', laneHead:'Pricier than target on {p}% of days vs {c}, main reason: {r}.', laneHeadOk:'Within target on {p}% of days vs {c}.',
 whyCompPromo:'{c} cut price while Malee didn\'t on {p}% of days ({c} cut price on {cp} of days vs Malee {mp})', whyMech:'; mostly {m} at ฿{u}/bottle',
 whyShallow:'when both cut price, Malee\'s cut was shallower on {p}% of days (average cut Malee {md} vs {c} {cd})',
 whyListUp:'regular-price gap on {p}% of days: Malee\'s list price rose ฿{a}→฿{b} while {c} stayed at ฿{cb}',
 whyListChg:'regular-price gap on {p}% of days: Malee list ฿{a}→฿{b}, {c} ฿{ca}→฿{cb}', whyList:'regular-price gap on {p}% of days: Malee list ฿{b} vs {c} ฿{cb}',
 whyMShallow:'Malee\'s own price cuts were not deep enough on {p}% of days',
 actCompPromo:'Cut Malee\'s price when {c} does: within target needs ≤ ฿{x}/bottle when {c} is at ฿{u}.',
 actShallow:'Deepen Malee\'s cut when both cut price: ≤ ฿{x}/bottle against {c} at ฿{u}.',
 actList:'Review Malee\'s ฿{b} list price vs {c} ฿{cb}: within target needs ≤ ฿{x}/bottle (or reset the target if the higher list price is intended).',
 actMShallow:'Deepen Malee\'s own price cuts to ≤ ฿{x}/bottle.', watchNote:'Monitor; no change needed yet.',
 why:'Why', act:'Action', thReason:'Main reason (pricier days)',
 limitsTag:'LIMITS', limits:'Flavors are tagged "All" (Green + White together) · data ends 8 Oct 2026 · off-promo prices are inferred (carry-forward regular price) · target band is provisional · no sell-out data, so days are not sales-weighted.',
 filtersBtn:'Filters', filtersAll:'All retailers', fallbackTag:'fallback (no promo overlap)', fallbackTip:'No price-cut-day overlap with Malee in the last 12 months here, so the competitor with the most listed days in this account is used ({d} day(s)).',
 topAlerts:'Top {n} of {m}', dot:'.', promoFreq:'Price-cut days: {c} {cp} vs Malee {mp}.', showMoreAlerts:'Show {n} more',
 wRange:'selected dates {a} – {b}', wAllFb:'full history, because the selected dates have fewer than 30 shared regular-price days',
 sumTitle:'Summary', bInBand:'Within target on {p} of {n} comparable days vs {c} (band {lo}–{hi}).', bTooExp:'Pricier than target on {p} of days, mainly: {r} ({rp}).', bTooCheap:'Cheaper than target on {p} of days, mainly: {r} ({rp}).', bNeverOut:'Never outside the band in these dates.',
 bMechCut:'{c}\'s most-used mechanic: {m} = ฿{u}/bottle vs regular price ฿{rsp} ({n} window(s)). Malee cut price on {mp} of days vs {c} {cp}.', bMechNoCut:'{c}\'s most-used mechanic: {m} (no price cut, {n} window(s)). Malee cut price on {mp} of days vs {c} {cp}.', bNoCompPromo:'{c} made no price cut in these dates. Malee cut price on {mp} of days.', bNoCmp:'No comparable days with {c} in these dates.',
 dlBands:'Bands CSV', dlZones:'Daily zones CSV', fLanes:'Calendar accounts', lanesAll:'All competitors', lanesMain:'Main competitor only', mainComp:'Main competitor', mainShort:'MAIN', maleeVariants:'Namhom (white) + Young coconut (green), one line in the file',
 vsMostCommon:'Most common best calendar match across the selected retailers', bandProv:'Target band (provisional)', bandShort:'Derived from regular prices until Marketing sets a target', bandPick:'Pick one retailer and channel to see its band; each account has its own.',
 zIn:'Within target', zAbove:'Pricier than target', zBelow:'Cheaper than target', zNone:'No comparison', zJust:'just outside (≤5 pts)', zWell:'well outside (>5 pts)',
 zNoneTip:'One brand has no known price on these days.', zNoMain:'No main competitor with the same pack here.', noBand:'No band (no shared regular-price days)',
 r_comp_promo:'Competitor cut price, Malee didn\'t', r_both_shallower:'Both cut price, Malee shallower', r_neither:'Neither cut price (regular-price gap)', r_malee_promo_shallow:'Malee cut price, still above target',
 r_malee_promo:'Malee cut price, competitor didn\'t', r_both_deeper:'Both cut price, Malee deeper', r_neither_below:'Neither cut price (regular-price gap)', r_comp_promo_still_below:'Competitor cut price, Malee still below target',
 onPromoShort:'price cut', tipBand:'Target band', tipBahtBand:'Malee within target (฿/bottle)', tipReason:'Reason',
 bandTip:'Provisional band: baseline {b} = median regular-price (regular price) index over {n} days ({w}), ±{h} pts. At the competitor\'s median regular price ฿{cr}, Malee is within target at ฿{lo}–{hi} per bottle.',
 thBand:'Target band (index · ฿/bottle)', thZones:'Within target / pricier / cheaper than target', kZone:'Days within target', kZoneNote:'Share of {n} comparable days (both priced) vs each account\'s main competitor',
 aTooExp:'Pricier than target on {p} of comparable days vs {c}; main reason: {r} ({rp} of days).', aTooCheap:'Cheaper than target on {p} of comparable days vs {c}.',
 legendTitle:'Zones (Malee vs main competitor)', legendMech:'Promo bars', tourLegend:'Tourist-only', mainLane:'Main competitor account',
 legendNote:'Zones span the Malee and main-competitor accounts. Band = Malee\'s regular-price index vs that competitor ± {h} pts (provisional). Gifts, stamps and premiums show as bars with their own label but are not price cuts. Hover a zone for prices, index and reason.',
 bahtBandNote:'green area = Malee price range that keeps the index within target',
 title:'Malee Coco 1000 ml – Promo Analysis',
 subtitle:'Promotions that actually ran in modern trade, Malee vs coconut-water competitors. Price index = Malee ÷ competitor per 100 ml × 100.',
 bannerTag:'SOURCE',
 banner:'History from the internal MT promo file, ending 8 Oct 2026 (last real data). Actual promos only; off-promo days use the last sensible regular price. Index band is provisional.',
 srcNote:'File extract {d} · {n} promo rows',
 tabOverview:'Overview', tabCalendar:'Promo calendar', tabPrice:'Price & index', tabMix:'Mechanic mix', tabAnom:'Anomalies', tabData:'Data & method',
 fRetailer:'Retailer', fChannel:'Channel', fPack:'Pack', fComp:'Main competitor', fVariant:'Variant', fMech:'Mechanic', fTourist:'Include tourist deals', fDate:'Dates', all:'All',
 allRetailers:'All retailers', allChannels:'All channels', allMech:'All mechanics', defComp:'Best calendar match (default)',
 varAll:'All variants', varGreen:'Tagged Green only', varNamhom:'Tagged Namhom only',
 pack_single:'Single bottle', pack_x2:'Pack of 2 (x2)', pack_x3:'Pack of 3 (x3)',
 noteCompReset:'{c} is not sold at this selection, so the competitor was reset to the best calendar match.',
 noteChanReset:'Channel reset: {c} is not in this retailer.', notePackReset:'Pack reset: {p} has no records here.',
 secAlerts:'Alerts', secAlertsSub:'Where the competitor cut price more often or deeper than Malee in the selected dates, or the data needs a look.',
 secKpi:'Scorecard – Malee vs main competitor', kpiSub:'{from} to {to} · {pack} · {n} retailer-channel(s) with Malee records. Competitor figures use each account\'s selected competitor.',
 secByRetailer:'By retailer and channel', secByRetailerSub:'Sorted by share of days pricier than target. Competitor = best price-cut calendar match per account (or fallback) unless you pick one. Index above 100 means Malee is dearer per 100 ml.',
 kPromoDays:'Price-cut days', kDepth:'Average depth', kWindows:'Promo windows', kMech:'Most-used mechanic', kIndex:'Average price index',
 kPromoDaysNote:'Share of priced days with the unit price below regular price (gifts, stamps, premiums don\'t count)', kDepthNote:'Day-weighted price cut vs regular price on price-cut days', kWindowsNote:'Distinct promo windows that ran', kMechNote:'By number of promo windows', kIndexNote:'Malee ÷ competitor per 100 ml × 100, days where both priced',
 vs:'vs', comp:'competitor', malee:'Malee',
 thLane:'Retailer · channel', thComp:'Competitor', thWhy:'Calendar match', thPD:'Price-cut days M / C', thDepth:'Depth M / C', thWin:'Windows M / C', thMech:'Top mechanic M / C', thIdx:'Avg index', thDays:'Comparable days', thStatus:'Read',
 notSold:'Not sold here', notSoldTip:'No record of this brand and pack at this retailer in the file', noMatchPack:'No matching pack', noComp:'No competitor in file',
 jacTip:'Jaccard overlap of price-cut days, {w}: {j} (shared days: {s})', w12:'last 12 months of the file', wAll:'full history (no overlap in last 12 months)',
 stDeeper:'Competitor deeper', stMore:'Competitor cuts price more often', stDearer:'Malee dearer', stCheaper:'Malee cheaper', stOk:'Even', stNoData:'No comparable days',
 aDeeper:'{c} cut {cd} on average vs Malee {md} ({d} pts deeper).', aMore:'{c} cut price on {cp} of days vs Malee {mp}.', aDearer:'Malee averaged index {i}: dearer than {c} per 100 ml on comparable days.',
 aStale:'Last Malee record ends {d}; later days have no price (carry-forward limit {n} day(s)).', aNoMalee:'No Malee record for this pack here, but competitor brands are present: {n}.', aTourist:'Tourist-only deals in range: {n}. Excluded from the index unless you tick "Include tourist deals".',
 aNone:'No alerts for this selection.', moreAlerts:'Show more alerts ({n})', aCoverage:'Data coverage', aStaleList:'Malee price runs out before the end of the dates (last record + {n}-day carry-forward). Last priced day:', aNoMaleeList:'No Malee record for this pack here; competitors only:',
 secCal:'Promo calendar', secCalSub:'Each block is a promo window that actually ran, coloured by mechanic and labelled with its depth. Dashed purple outline = tourist-only.',
 secPrice:'Daily price per 100 ml and price index', secPriceSub:'Price-cut price on price-cut days, last sensible regular price on other days. Index is drawn only on days where both brands have a price for the same pack.',
 perML:'฿ per 100 ml', index:'Price index', noPrice:'No comparable prices in this range.',
 secMix:'Mechanic mix', secMixSub:'Share of promo windows by mechanic in the selected retailers and dates.',
 secDepth:'Depth distribution', secDepthSub:'Number of promo windows by discount depth versus regular price. Mechanics with no unit price cut (stamps, gifts, points) are left out.', windowsN:'windows',
 secAnom:'Anomalies and excluded rows', anomSub:'{a} Actual rows were flagged and kept out of the index and the regular price carry-forward (date problems remove the whole row; regular price or price problems remove just that value). Planned and cancelled rows are dropped and only counted here.',
 exPlan:'Planned rows dropped', exCancel:'Cancelled rows dropped', exDup:'Duplicate rows merged', exAnom:'Flagged rows', exAnomNote:'Excluded from index', exPlanNote:'Not shown: future plans are not public', exDupNote:'Same retailer, pack, dates, regular price and mechanic: counted once', exCancelNote:'Promos that did not run',
 secAnomList:'Flagged rows', thRow:'File row', thBrand:'Brand', thPack:'Pack', thStart:'Start', thEnd:'End', thMechRaw:'Mechanic', thDetail:'Detail', thRSP:'Regular price', thIssue:'Issue', thUsed:'Effect',
 effRow:'Whole row excluded', effRsp:'Regular price not used', effPrice:'Promo price not used',
 secData:'Promo windows', dataSub:'Windows matching the filters (Actual, valid dates, duplicates merged): {n}.', search:'Search retailer, brand, mechanic…',
 dlWin:'Download windows CSV', dlDaily:'Download daily CSV',
 thVariant:'Variant', thPromo:'Promo price', thUnit:'Per bottle', thP100:'฿/100 ml', thDepthPct:'Depth', thFlags:'Flags',
 fgTourist:'Tourist', fgImplied:'Implied', fgMember:'Member', fgAnom:'Flagged', prev:'‹ Prev', next:'Next ›', page:'Page {p} of {n}',
 secMethod:'Methodology',
 footer:'Built from Actual promo rows only; planned and cancelled promos are not shown. Off-promo prices are inferred, not observed. Recommendations are analysis, not established fact.',
 tipDay:'{d}', tipPrice:'{b}: ฿{p}/100 ml ({u} per bottle){promo}', onPromo:' · promo', carried:' · regular price carried',
 days:'days', na:'–'
},
th: { pkBottle:'ขวด',pkMl:'มล.',pkChange:'ราคาปกติ {a} → {b} เมื่อ {d}',pkMore:'(+{n} ครั้งก่อนหน้า)',pkStable:'ราคาปกติ ไม่เปลี่ยนในช่วงวันที่ที่เลือก',pkNoRsp:'ไม่มี ราคาปกติ ในช่วงวันที่ที่เลือก',pkNoShot:'ไม่มีภาพสินค้า',pkTip:'ราคาปกติ ล่าสุดที่ผ่านการคัดกรอง (ราคาปกติบนชั้นวาง ไม่รวมข้อมูลผิดปกติ) ในช่วงวันที่ที่เลือก ต่อขวดและต่อ 100 มล.', secMixSub2:'สัดส่วนรอบโปรฯ แยกตามกลไก ในห้างและช่วงวันที่ที่เลือก กลไกที่ใหญ่ที่สุดของแต่ละแบรนด์มีป้ายกำกับ กลไกอื่นที่มี 20% ขึ้นไปมีป้ายขนาดเล็ก',
 vTakeaways:'ข้อสรุปเชิงกลยุทธ์', vHead2:'ในช่วง 12 เดือนที่เลือก มาลีแพงกว่าเป้าหมายเกือบทั้งปีใน {n} ห้าง-ช่องทาง: {lanes}', vHeadNone2:'ไม่มีห้าง-ช่องทางใดที่แพงกว่าเป้าหมายเกือบตลอดช่วงที่เลือก',
 vPromo:'<b>ปัญหาด้านโปรโมชัน</b> (ราคาป้ายใกล้เคียงคู่แข่ง แต่คู่แข่งลดราคาบ่อยกว่าหรือลึกกว่า): {lanes}', vSpecific:'<b>ช่องว่างเฉพาะคู่แข่งรายเดียว</b> (แพงกว่าส่วนใหญ่เฉพาะเมื่อเทียบคู่แข่งหลัก ไม่ใช่ทั้งตลาด): {lanes}',
 vList:'<b>ปัญหาราคาป้าย</b> (ส่วนใหญ่อยู่ในกรอบเป้าหมาย แต่ราคาป้ายสูงกว่าค่าเฉลี่ยคู่แข่ง {lo}–{hi}%): {lanes}',
 vOnline:'นี่คือข้อสรุปเชิงกลยุทธ์จากข้อมูลย้อนหลังในไฟล์ การปรับราคารายวันจะทำได้เมื่อมีการติดตามราคาออนไลน์ในภายหลัง',
 vRule2:'ป้าย: "แพงกว่าเป้าหมายเกือบทั้งปี" = อย่างน้อย 50% ของวันที่เทียบได้อยู่เหนือกรอบเป้าหมาย · "ส่วนใหญ่อยู่ในกรอบเป้าหมาย" = อย่างน้อย 50% อยู่ในกรอบ · นอกนั้น "ผสม" ปัดเศษแบบเศษเหลือมากสุด ไม่ได้ถ่วงน้ำหนักตามยอดขาย การเทียบกับตลาดใช้ค่าเฉลี่ยอย่างง่ายของคู่แข่งทุกรายในห้าง-ช่องทางนั้น',
 tag_pricey:'แพงกว่าเป้าหมายเกือบทั้งปี', tag_within:'ส่วนใหญ่อยู่ในกรอบเป้าหมาย', tag_mixed:'ผสมตลอดปี',
 type_promo:'ปัญหาด้านโปรโมชัน', type_specific:'ช่องว่างเฉพาะคู่แข่งรายเดียว', type_list:'ปัญหาราคาป้าย', pattern:'รูปแบบ', stratQ:'คำถามเชิงกลยุทธ์',
 patPromo:'ราคาป้ายใกล้เคียงค่าเฉลี่ยคู่แข่ง (ดัชนีราคาปกติ {rsp}) แต่ {c} ลดราคา {cp} ของวัน มาลี {mp} มาลีจึงแพงกว่าเป้าหมาย {p}% ของวัน',
 patDeeper:'ส่วนลดของคู่แข่งยังลึกกว่าโดยเฉลี่ย ({cd} เทียบ มาลี {md})', patMech:'{c} ใช้ {m} เป็นหลัก (ประมาณ ฿{u}/ขวด)',
 patSpecific:'แพงกว่าเป้าหมาย {p}% ของวันเมื่อเทียบ {c} แต่เพียง {pa}% เมื่อเทียบค่าเฉลี่ยคู่แข่ง {n} ราย',
 patList:'ราคาปกติของมาลีสูงกว่าค่าเฉลี่ยคู่แข่ง {n} ราย {x}% (ดัชนีราคาปกติ {rsp}; รวมโปรฯ {avg}) ที่ดู "อยู่ในกรอบเป้าหมาย" {in}% ของวันเป็นเพราะกรอบอิงจากส่วนต่างปกติของมาลีเอง',
 qFreq:'มาลีควรจัดลดราคาให้ถี่เท่า {c} ที่ {r} หรือยอมแพงกว่าในวันที่ {c} ลดราคา?',
 qDepth:'มาลีควรตอบ {m} ของ {c} (ประมาณ ฿{u}/ขวด) ที่ {r} ด้วยการลดลึกขึ้น หรือคงส่วนลดไว้เพื่อรักษามาร์จิ้น?',
 qSpecific:'{c} คือคู่เทียบที่สำคัญที่ {r} จริงหรือไม่ หรือมาลีควรตั้งราคาเทียบกับตลาดโดยรวม?',
 qList:'ราคาป้ายที่สูงกว่า {x}% ที่ {r} คุ้มค่ากับแรงดึงของแบรนด์หรือไม่ หรือควรทบทวนราคาป้าย?',
 secKpi2:'สกอร์การ์ด – มาลีเทียบค่าเฉลี่ยคู่แข่ง', kpiSub2:'{from} ถึง {to} · {pack} · {n} ห้าง-ช่องทาง · แต่ละแถวเทียบมาลีกับค่าเฉลี่ยอย่างง่ายของคู่แข่งทุกรายในห้าง-ช่องทางนั้น',
 scGood:'ดีสำหรับมาลี', scMid:'ปานกลาง', scBad:'อ่อนสำหรับมาลี', scBasis:'เกณฑ์: มาลีเทียบค่าเฉลี่ยอย่างง่ายของคู่แข่งทุกรายในห้าง-ช่องทาง (ตามวันที่และแพ็กที่เลือก ไม่ถ่วงน้ำหนักยอดขาย) ค่าตัดสีมาจากการกระจายของทุกห้าง-ช่องทางใน 12 เดือน กลไกโปรฯ ไม่ใส่สี',
 scComps:'จำนวนคู่แข่ง', scMech:'กลไกที่ใช้บ่อย ม. / คู่แข่ง', scCount:'จำนวนห้าง-ช่องทาง เขียว / เหลือง / แดง', pts:'จุด', scIdxSub:'มาลี ÷ เฉลี่ยคู่แข่ง × 100', scPrSub:'วันที่เกินส่วนต่างปกติ + 5 จุด',
 fewComp:'คู่แข่งน้อย', fewTip:'มีคู่แข่งเพียง {n} รายในห้าง-ช่องทางนี้ ค่าเฉลี่ยจึงอิงแบรนด์น้อยมาก',
 sc_gCut:'ส่วนต่างวันลดราคา', sc_gDep:'ส่วนต่างความลึกส่วนลด', sc_rWin:'สัดส่วนรอบโปรฯ', sc_rsp:'ดัชนีราคาปกติ', sc_avg:'ดัชนีราคาเฉลี่ย', sc_pricier:'แพงกว่าเป้าหมาย (เทียบค่าเฉลี่ย)',
 scDir_gCut:'สูง = ดี', scDir_gDep:'สูง = ดี', scDir_rWin:'สูง = ดี', scDir_rsp:'ต่ำ = ดี', scDir_avg:'ต่ำ = ดี', scDir_pricier:'ต่ำ = ดี',
 scTip_gCut:'% วันลดราคาของมาลี ลบค่าเฉลี่ยคู่แข่ง (จุด) เขียว ≥ +5 · เหลือง −8 ถึง +5 · แดง < −8', scTip_gDep:'ความลึกส่วนลดเฉลี่ยของมาลี ลบค่าเฉลี่ยคู่แข่ง (จุด; ไม่นับคู่แข่งที่ไม่เคยลดราคา) เขียว ≥ 0 · เหลือง −5 ถึง 0 · แดง < −5',
 scTip_rWin:'รอบโปรฯ มาลี ÷ ค่าเฉลี่ยคู่แข่ง เขียว ≥ 1.25 · เหลือง 0.75–1.25 · แดง < 0.75', scTip_rsp:'มัธยฐานของ ราคาปกติ มาลี ÷ ราคาปกติ เฉลี่ยคู่แข่ง × 100 เขียว < 102.5 · เหลือง 102.5–104 · แดง ≥ 104',
 scTip_avg:'ดัชนีราคารายวันเฉลี่ยเทียบค่าเฉลี่ยคู่แข่ง รวมราคาโปรฯ เขียว < 104 · เหลือง 104–106 · แดง ≥ 106', scTip_pricier:'สัดส่วนวันที่ดัชนีของมาลีเทียบค่าเฉลี่ยคู่แข่งสูงกว่าดัชนีราคาปกติเกิน 5 จุด เขียว < 15% · เหลือง 15–35% · แดง ≥ 35%',
 secPrice2:'ดัชนีราคารายสัปดาห์เทียบคู่แข่งหลัก', secPriceSub2:'ค่าเฉลี่ยรายสัปดาห์ของดัชนีรายวันของมาลี (มาลี ÷ คู่แข่งหลัก ต่อ 100 มล. × 100) บนแถบกรอบเป้าหมาย สัปดาห์ที่แรเงาและจุดใหญ่คือนอกกรอบ ชี้ที่จุดเพื่อดูสัปดาห์ ราคา และสาเหตุหลัก เปลี่ยนห้าง-ช่องทางหรือคู่แข่งได้ที่ตัวกรอง',
 wkAvg:'ดัชนีเฉลี่ยรายสัปดาห์', wkPerBottle:'เฉลี่ยต่อขวด', wkCuts:'วันลดราคา: มาลี {m}, {b} {c} (จาก {n} วัน)', wkSum:'{a} จาก {n} สัปดาห์อยู่เหนือกรอบ {b} สัปดาห์อยู่ใต้กรอบ', wkSumR:'สาเหตุหลักเมื่ออยู่เหนือกรอบ: {r}',
 wkLine:'ดัชนีเฉลี่ยรายสัปดาห์', wkAbove:'สัปดาห์เหนือกรอบ', wkBelow:'สัปดาห์ใต้กรอบ', wkParity:'ดัชนี 100 (ราคาเท่ากัน)',
 secMsSub:'กลไกที่แต่ละแบรนด์ใช้บ่อยที่สุด เป็นสัดส่วนของวันที่มีโปรฯ ของแบรนด์นั้นในห้างและช่วงวันที่ที่เลือก (รวมกันอาจเกิน 100% เมื่อกลไกซ้อนกัน)', secMixBars:'สัดส่วนรอบโปรฯ แยกตามกลไก', msDays:'{n} วันโปรฯ (ห้าง × วัน)',
 vBandNote:'กรอบเป้าหมายเป็นค่าชั่วคราว: คำนวณจากส่วนต่างราคาปกติที่มาลีมักมีเทียบคู่แข่งแต่ละราย ยังไม่ได้กำหนดโดยฝ่ายการตลาด',
 secVerdict:'ข้อสรุป', verdictSub:'{from} ถึง {to} · {pack} · แต่ละห้าง-ช่องทางเทียบคู่แข่งหลัก · สัดส่วนจากวันที่เทียบได้ (มีราคาทั้งสองแบรนด์)',
 vHead:'มาลีแพงกว่าเป้าหมายในวันที่เทียบได้ส่วนใหญ่ใน {n} ห้าง-ช่องทาง: {lanes}', vHeadNone:'ไม่มีห้าง-ช่องทางใดที่แพงกว่าเป้าหมายในวันส่วนใหญ่ในมุมมองนี้',
 vDriver:'สาเหตุหลัก: {r}', vOk:'{n} ห้าง-ช่องทางส่วนใหญ่อยู่ในกรอบเป้าหมาย', vWatchLine:'ต้องเฝ้าดู: {lanes}',
 vActions:'ข้อเสนอแนะ', vRule:'ลงมือ = แพงกว่าเป้าหมาย ≥50% ของวันที่เทียบได้ · เฝ้าดู = 35–49% · ปัดเศษแบบเศษเหลือมากสุด ทุกห้าง-ช่องทางรวมได้ 100% · ไม่ได้ถ่วงน้ำหนักตามยอดขาย',
 tagAct:'ลงมือ', tagWatch:'เฝ้าดู', laneHead:'แพงกว่าเป้าหมาย {p}% ของวัน เทียบ {c} สาเหตุหลัก: {r}', laneHeadOk:'อยู่ในกรอบเป้าหมาย {p}% ของวัน เทียบ {c}',
 whyCompPromo:'{c} ลดราคาขณะที่มาลีไม่ลด {p}% ของวัน ({c} ลดราคา {cp} ของวัน มาลี {mp})', whyMech:' ส่วนใหญ่เป็น {m} ที่ ฿{u}/ขวด',
 whyShallow:'เมื่อลดราคาทั้งคู่ มาลีลดน้อยกว่า {p}% ของวัน (ส่วนลดเฉลี่ย มาลี {md} เทียบ {c} {cd})',
 whyListUp:'ช่องว่างราคาปกติ {p}% ของวัน: ราคาป้ายมาลีขึ้นจาก ฿{a}→฿{b} ขณะที่ {c} คงที่ ฿{cb}',
 whyListChg:'ช่องว่างราคาปกติ {p}% ของวัน: ราคาป้ายมาลี ฿{a}→฿{b}, {c} ฿{ca}→฿{cb}', whyList:'ช่องว่างราคาปกติ {p}% ของวัน: ราคาป้ายมาลี ฿{b} เทียบ {c} ฿{cb}',
 whyMShallow:'การลดราคาของมาลีเองยังไม่ลึกพอ {p}% ของวัน',
 actCompPromo:'ลดราคามาลีในช่วงเดียวกับ {c}: ต้องไม่เกิน ฿{x}/ขวด เมื่อ {c} ขาย ฿{u} จึงจะอยู่ในกรอบเป้าหมาย',
 actShallow:'ลดราคามาลีให้ลึกขึ้นเมื่อลดราคาพร้อมกัน: ไม่เกิน ฿{x}/ขวด เทียบ {c} ที่ ฿{u}',
 actList:'ทบทวนราคาป้ายมาลี ฿{b} เทียบ {c} ฿{cb}: ต้องไม่เกิน ฿{x}/ขวด จึงจะอยู่ในกรอบ (หรือปรับเป้าหมายใหม่หากตั้งใจขึ้นราคา)',
 actMShallow:'ลดราคามาลีให้ลึกขึ้นเป็นไม่เกิน ฿{x}/ขวด', watchNote:'ติดตามต่อ ยังไม่ต้องปรับ',
 why:'สาเหตุ', act:'สิ่งที่ควรทำ', thReason:'สาเหตุหลัก (วันที่แพงกว่าเป้า)',
 limitsTag:'ข้อจำกัด', limits:'รสชาติติดป้ายรวมทุกรสชาติ (เขียว + ขาวรวมกัน) · ข้อมูลสิ้นสุด 8 ต.ค. 2026 · ราคานอกช่วงโปรฯ เป็นค่าประมาณ (ใช้ ราคาปกติ ล่าสุดต่อ) · กรอบเป้าหมายเป็นค่าชั่วคราว · ไม่มีข้อมูลยอดขาย จึงไม่ได้ถ่วงน้ำหนักวันตามยอดขาย',
 filtersBtn:'ตัวกรอง', filtersAll:'ทุกห้าง', fallbackTag:'สำรอง (ไม่มีวันโปรฯ ซ้อนกัน)', fallbackTip:'ไม่มีวันลดราคาซ้อนกับมาลีใน 12 เดือนล่าสุดที่นี่ จึงใช้คู่แข่งที่มีวันวางขายมากที่สุดในห้าง-ช่องทางนี้ ({d} วัน)',
 topAlerts:'{n} อันดับแรกจาก {m}', dot:'', promoFreq:'วันที่ลดราคา: {c} {cp} มาลี {mp}', showMoreAlerts:'ดูเพิ่มอีก {n} รายการ',
 wRange:'ช่วงวันที่ที่เลือก {a} – {b}', wAllFb:'ข้อมูลทั้งหมด เพราะช่วงวันที่ที่เลือกมีวันราคาปกติร่วมกันน้อยกว่า 30 วัน',
 sumTitle:'สรุป', bInBand:'อยู่ในกรอบเป้าหมาย {p} จาก {n} วันที่เทียบได้ เทียบ {c} (กรอบ {lo}–{hi})', bTooExp:'แพงกว่าเป้าหมาย {p} ของจำนวนวัน สาเหตุหลัก: {r} ({rp})', bTooCheap:'ถูกกว่าเป้าหมาย {p} ของจำนวนวัน สาเหตุหลัก: {r} ({rp})', bNeverOut:'ไม่ออกนอกกรอบเลยในช่วงวันที่นี้',
 bMechCut:'กลไกที่ {c} ใช้บ่อยที่สุด: {m} = ฿{u}/ขวด เทียบ ราคาปกติ ฿{rsp} ({n} รอบ) มาลีลดราคา {mp} ของจำนวนวัน เทียบ {c} {cp}', bMechNoCut:'กลไกที่ {c} ใช้บ่อยที่สุด: {m} (ไม่ลดราคา {n} รอบ) มาลีลดราคา {mp} ของจำนวนวัน เทียบ {c} {cp}', bNoCompPromo:'{c} ไม่ได้ลดราคาในช่วงนี้ มาลีลดราคา {mp} ของจำนวนวัน', bNoCmp:'ไม่มีวันที่เทียบกับ {c} ได้ในช่วงนี้',
 dlBands:'CSV กรอบดัชนี', dlZones:'CSV โซนรายวัน', fLanes:'แถวในปฏิทิน', lanesAll:'คู่แข่งทั้งหมด', lanesMain:'เฉพาะคู่แข่งหลัก', mainComp:'คู่แข่งหลัก', mainShort:'หลัก', maleeVariants:'น้ำหอม (ขาว) + มะพร้าวอ่อน (เขียว) เป็นรายการเดียวกันในไฟล์',
 vsMostCommon:'คู่แข่งที่ปฏิทินตรงกันมากที่สุดซึ่งพบบ่อยที่สุดในห้างที่เลือก', bandProv:'กรอบเป้าหมาย (ชั่วคราว)', bandShort:'คำนวณจากราคาปกติ จนกว่าฝ่ายการตลาดจะกำหนดเป้าหมาย', bandPick:'เลือกห้างและช่องทางเดียวเพื่อดูกรอบ แต่ละห้างมีกรอบของตัวเอง',
 zIn:'อยู่ในกรอบเป้าหมาย', zAbove:'แพงกว่าเป้าหมาย', zBelow:'ถูกกว่าเป้าหมาย', zNone:'เทียบไม่ได้', zJust:'เกินขอบเล็กน้อย (≤5 จุด)', zWell:'เกินขอบมาก (>5 จุด)',
 zNoneTip:'มีแบรนด์หนึ่งที่ไม่ทราบราคาในวันเหล่านี้', zNoMain:'ไม่มีคู่แข่งหลักที่มีแพ็กเดียวกันที่นี่', noBand:'ไม่มีกรอบ (ไม่มีวันที่มีราคาปกติร่วมกัน)',
 r_comp_promo:'คู่แข่งลดราคา มาลีไม่ลด', r_both_shallower:'ลดราคาทั้งคู่ มาลีลดน้อยกว่า', r_neither:'ไม่มีใครลดราคา (ช่องว่างราคาปกติ)', r_malee_promo_shallow:'มาลีลดราคาแล้ว แต่ยังแพงกว่าเป้าหมาย',
 r_malee_promo:'มาลีลดราคา คู่แข่งไม่ลด', r_both_deeper:'ลดราคาทั้งคู่ มาลีลดลึกกว่า', r_neither_below:'ไม่มีใครลดราคา (ช่องว่างราคาปกติ)', r_comp_promo_still_below:'คู่แข่งลดราคา แต่มาลียังถูกกว่าเป้าหมาย',
 onPromoShort:'ลดราคา', tipBand:'กรอบเป้าหมาย', tipBahtBand:'ราคามาลีที่อยู่ในกรอบเป้าหมาย (฿/ขวด)', tipReason:'สาเหตุ',
 bandTip:'กรอบชั่วคราว: ค่ากลาง {b} = มัธยฐานของดัชนีราคาปกติ (ราคาปกติ) จาก {n} วัน ({w}) ±{h} จุด ที่ ราคาปกติ มัธยฐานของคู่แข่ง ฿{cr} มาลีจะอยู่ในกรอบเป้าหมายเมื่อราคา ฿{lo}–{hi} ต่อขวด',
 thBand:'กรอบ (ดัชนี · ฿/ขวด)', thZones:'ในกรอบเป้าหมาย / แพงกว่าเป้า / ถูกกว่าเป้า', kZone:'วันที่อยู่ในกรอบเป้าหมาย', kZoneNote:'สัดส่วนจาก {n} วันที่เทียบได้ (มีราคาทั้งคู่) เทียบคู่แข่งหลักของแต่ละห้าง',
 aTooExp:'แพงกว่าเป้าหมาย {p} ของวันที่เทียบได้ เทียบ {c} สาเหตุหลัก: {r} ({rp} ของจำนวนวัน)', aTooCheap:'ถูกกว่าเป้าหมาย {p} ของวันที่เทียบได้ เทียบ {c}',
 legendTitle:'โซน (มาลีเทียบคู่แข่งหลัก)', legendMech:'แถบโปรฯ', tourLegend:'เฉพาะนักท่องเที่ยว', mainLane:'แถวคู่แข่งหลัก',
 legendNote:'โซนครอบแถวมาลีและแถวคู่แข่งหลัก กรอบ = ดัชนีราคาปกติของมาลีเทียบคู่แข่งรายนั้น ± {h} จุด (ชั่วคราว) ของแถม แสตมป์ ของพรีเมียม แสดงเป็นแถบพร้อมป้ายของตัวเองแต่ไม่นับเป็นการลดราคา ชี้ที่โซนเพื่อดูราคา ดัชนี และสาเหตุ',
 bahtBandNote:'พื้นที่สีเขียว = ช่วงราคามาลีที่ทำให้ดัชนีอยู่ในกรอบเป้าหมาย',
 title:'มาลี โคโค่ 1000 มล. – วิเคราะห์โปรโมชัน',
 subtitle:'โปรโมชันที่เกิดขึ้นจริงในโมเดิร์นเทรด มาลีเทียบคู่แข่งน้ำมะพร้าว ดัชนีราคา = ราคามาลี ÷ ราคาคู่แข่ง ต่อ 100 มล. × 100',
 bannerTag:'แหล่งข้อมูล',
 banner:'ข้อมูลย้อนหลังจากไฟล์โปรโมชันช่องทางโมเดิร์นเทรดภายใน สิ้นสุด 8 ต.ค. 2026 (ข้อมูลจริงล่าสุด) ใช้เฉพาะโปรฯ ที่เกิดขึ้นจริง วันที่ไม่มีโปรฯ ใช้ ราคาปกติ ล่าสุดที่สมเหตุสมผล กรอบดัชนีเป็นค่าชั่วคราว',
 srcNote:'ไฟล์ดึงข้อมูล {d} · {n} แถวโปรฯ',
 tabOverview:'ภาพรวม', tabCalendar:'ปฏิทินโปรโมชัน', tabPrice:'ราคาและดัชนี', tabMix:'รูปแบบโปรโมชัน', tabAnom:'ข้อมูลผิดปกติ', tabData:'ข้อมูลและวิธีคำนวณ',
 fRetailer:'ห้าง/ร้านค้า', fChannel:'ช่องทาง', fPack:'แพ็ก', fComp:'คู่แข่งหลัก', fVariant:'สูตร', fMech:'กลไกโปรฯ', fTourist:'รวมดีลนักท่องเที่ยว', fDate:'ช่วงวันที่', all:'ทั้งหมด',
 allRetailers:'ทุกห้าง/ร้านค้า', allChannels:'ทุกช่องทาง', allMech:'ทุกกลไก', defComp:'ปฏิทินโปรฯ ตรงกันมากที่สุด (ค่าเริ่มต้น)',
 varAll:'ทุกสูตร', varGreen:'เฉพาะที่ระบุว่าเขียว (มะพร้าว)', varNamhom:'เฉพาะที่ระบุว่าน้ำหอม',
 pack_single:'ขวดเดี่ยว', pack_x2:'แพ็ก 2 ขวด (x2)', pack_x3:'แพ็ก 3 ขวด (x3)',
 noteCompReset:'ไม่พบ {c} ในตัวเลือกนี้ จึงเปลี่ยนเป็นคู่แข่งที่ปฏิทินโปรฯ ตรงกันมากที่สุด',
 noteChanReset:'รีเซ็ตช่องทาง: ห้างนี้ไม่มีช่องทาง {c}', notePackReset:'รีเซ็ตแพ็ก: ไม่พบข้อมูล {p} ที่นี่',
 secAlerts:'การแจ้งเตือน', secAlertsSub:'จุดที่คู่แข่งลดราคาบ่อยกว่าหรือลึกกว่ามาลีในช่วงที่เลือก หรือข้อมูลที่ควรตรวจสอบ',
 secKpi:'สกอร์การ์ด – มาลีเทียบคู่แข่งหลัก', kpiSub:'{from} ถึง {to} · {pack} · {n} ห้าง-ช่องทางที่มีข้อมูลมาลี ตัวเลขคู่แข่งใช้คู่แข่งที่เลือกในแต่ละห้าง',
 secByRetailer:'แยกตามห้างและช่องทาง', secByRetailerSub:'เรียงตามสัดส่วนวันที่แพงกว่าเป้าหมาย คู่แข่ง = แบรนด์ที่วันลดราคาตรงกันมากที่สุดในแต่ละห้าง-ช่องทาง (หรือสำรอง) เว้นแต่จะเลือกเอง ดัชนีเกิน 100 หมายถึงมาลีแพงกว่าต่อ 100 มล.',
 kPromoDays:'วันที่ลดราคา', kDepth:'ส่วนลดเฉลี่ย', kWindows:'จำนวนรอบโปรฯ', kMech:'กลไกที่ใช้บ่อยที่สุด', kIndex:'ดัชนีราคาเฉลี่ย',
 kPromoDaysNote:'สัดส่วนวันที่ราคาต่อหน่วยต่ำกว่า ราคาปกติ จากวันที่ทราบราคา (ของแถม แสตมป์ ของพรีเมียม ไม่นับ)', kDepthNote:'ส่วนลดจาก ราคาปกติ เฉลี่ยถ่วงตามจำนวนวันที่ลดราคา', kWindowsNote:'จำนวนรอบโปรฯ ที่เกิดขึ้นจริง', kMechNote:'นับตามจำนวนรอบโปรฯ', kIndexNote:'ราคามาลี ÷ คู่แข่ง ต่อ 100 มล. × 100 เฉพาะวันที่มีราคาทั้งคู่',
 vs:'เทียบ', comp:'คู่แข่ง', malee:'มาลี',
 thLane:'ห้าง · ช่องทาง', thComp:'คู่แข่ง', thWhy:'ความตรงกันของปฏิทิน', thPD:'วันลดราคา ม. / ค.', thDepth:'ส่วนลด ม. / ค.', thWin:'รอบโปรฯ ม. / ค.', thMech:'กลไกหลัก ม. / ค.', thIdx:'ดัชนีเฉลี่ย', thDays:'วันที่เทียบได้', thStatus:'สรุป',
 notSold:'ไม่มีขายที่นี่', notSoldTip:'ไม่พบข้อมูลแบรนด์และแพ็กนี้ที่ห้างนี้ในไฟล์', noMatchPack:'ไม่มีแพ็กที่เทียบกันได้', noComp:'ไม่มีคู่แข่งในไฟล์',
 jacTip:'ค่าความซ้อนทับของวันที่ลดราคา ({w}): {j} ({s} วันที่ตรงกัน)', w12:'12 เดือนล่าสุดของไฟล์', wAll:'ข้อมูลทั้งหมด (12 เดือนล่าสุดไม่ซ้อนทับ)',
 stDeeper:'คู่แข่งลดลึกกว่า', stMore:'คู่แข่งลดราคาบ่อยกว่า', stDearer:'มาลีแพงกว่า', stCheaper:'มาลีถูกกว่า', stOk:'ใกล้เคียงกัน', stNoData:'ไม่มีวันที่เทียบได้',
 aDeeper:'{c} ลดเฉลี่ย {cd} เทียบมาลี {md} (ลึกกว่า {d} จุด)', aMore:'{c} ลดราคา {cp} ของจำนวนวัน เทียบมาลี {mp}', aDearer:'ดัชนีเฉลี่ยของมาลี {i}: แพงกว่า {c} ต่อ 100 มล. ในวันที่เทียบได้',
 aStale:'ข้อมูลมาลีล่าสุดสิ้นสุด {d} วันหลังจากนั้นไม่มีราคา (ใช้ราคาเดิมต่อได้ไม่เกิน {n} วัน)', aNoMalee:'ไม่พบข้อมูลมาลีแพ็กนี้ที่นี่ แต่มีคู่แข่ง {n} แบรนด์', aTourist:'มีดีลเฉพาะนักท่องเที่ยว {n} รายการในช่วงนี้ ไม่นำมาคิดดัชนี เว้นแต่จะติ๊ก "รวมดีลนักท่องเที่ยว"',
 aNone:'ไม่มีการแจ้งเตือนสำหรับตัวเลือกนี้', moreAlerts:'ดูการแจ้งเตือนเพิ่มอีก {n} รายการ', aCoverage:'ความครบถ้วนของข้อมูล', aStaleList:'ราคามาลีสิ้นสุดก่อนช่วงวันที่ที่เลือก (ข้อมูลล่าสุด + ใช้ราคาเดิมต่อได้ {n} วัน) วันสุดท้ายที่มีราคา:', aNoMaleeList:'ไม่พบข้อมูลมาลีแพ็กนี้ที่นี่ มีเฉพาะคู่แข่ง:',
 secCal:'ปฏิทินโปรโมชัน', secCalSub:'แต่ละแถบคือรอบโปรฯ ที่เกิดขึ้นจริง สีตามกลไก และระบุ % ส่วนลด กรอบเส้นประสีม่วง = เฉพาะนักท่องเที่ยว',
 secPrice:'ราคาต่อ 100 มล. รายวัน และดัชนีราคา', secPriceSub:'ราคาลดในวันที่ลดราคา และ ราคาปกติ ล่าสุดที่สมเหตุสมผลในวันอื่น ดัชนีแสดงเฉพาะวันที่ทั้งสองแบรนด์มีราคาแพ็กเดียวกัน',
 perML:'บาท ต่อ 100 มล.', index:'ดัชนีราคา', noPrice:'ไม่มีราคาที่เทียบกันได้ในช่วงนี้',
 secMix:'รูปแบบโปรโมชัน', secMixSub:'สัดส่วนรอบโปรฯ แยกตามกลไก ในห้างและช่วงวันที่เลือก',
 secDepth:'การกระจายของส่วนลด', secDepthSub:'จำนวนรอบโปรฯ แยกตาม % ส่วนลดจาก ราคาปกติ ไม่รวมกลไกที่ไม่ลดราคาต่อหน่วย (แสตมป์ ของแถม แต้ม)', windowsN:'รอบ',
 secAnom:'ข้อมูลผิดปกติและแถวที่ตัดออก', anomSub:'มี {a} แถวที่เกิดขึ้นจริงซึ่งถูกทำเครื่องหมายและไม่นำไปคิดดัชนีหรือใช้ต่อราคา ราคาปกติ (ปัญหาวันที่ตัดทั้งแถว ปัญหา ราคาปกติ หรือราคาตัดเฉพาะค่านั้น) แถวแผนและแถวที่ยกเลิกถูกตัดออกและแสดงเป็นจำนวนเท่านั้น',
 exPlan:'แถวแผนที่ตัดออก', exCancel:'แถวยกเลิกที่ตัดออก', exDup:'แถวซ้ำที่รวมแล้ว', exAnom:'แถวที่ผิดปกติ', exAnomNote:'ไม่นำไปคิดดัชนี', exPlanNote:'ไม่แสดง เพราะแผนในอนาคตไม่ใช่ข้อมูลสาธารณะ', exDupNote:'ห้าง แพ็ก วันที่ ราคาปกติ และกลไกเดียวกัน: นับเพียงครั้งเดียว', exCancelNote:'โปรฯ ที่ไม่ได้เกิดขึ้นจริง',
 secAnomList:'แถวที่ผิดปกติ', thRow:'แถวในไฟล์', thBrand:'แบรนด์', thPack:'แพ็ก', thStart:'เริ่ม', thEnd:'สิ้นสุด', thMechRaw:'กลไก', thDetail:'รายละเอียด', thRSP:'ราคาปกติ', thIssue:'ปัญหา', thUsed:'ผลกระทบ',
 effRow:'ตัดทั้งแถว', effRsp:'ไม่ใช้ ราคาปกติ', effPrice:'ไม่ใช้ราคาโปรฯ',
 secData:'รอบโปรโมชัน', dataSub:'{n} รอบตรงกับตัวกรอง (โปรฯ ที่เกิดขึ้นจริง วันที่ถูกต้อง รวมแถวซ้ำแล้ว)', search:'ค้นหาห้าง แบรนด์ กลไก…',
 dlWin:'ดาวน์โหลด CSV รอบโปรฯ', dlDaily:'ดาวน์โหลด CSV รายวัน',
 thVariant:'สูตร', thPromo:'ราคาโปรฯ', thUnit:'ต่อขวด', thP100:'บาท/100 มล.', thDepthPct:'ส่วนลด', thFlags:'หมายเหตุ',
 fgTourist:'นักท่องเที่ยว', fgImplied:'คำนวณ', fgMember:'สมาชิก', fgAnom:'ผิดปกติ', prev:'‹ ก่อนหน้า', next:'ถัดไป ›', page:'หน้า {p} จาก {n}',
 secMethod:'วิธีคำนวณ',
 footer:'สร้างจากแถวโปรฯ ที่เกิดขึ้นจริงเท่านั้น ไม่แสดงโปรฯ ที่เป็นแผนหรือยกเลิก ราคาวันที่ไม่มีโปรฯ เป็นการประมาณ ไม่ใช่ราคาที่สังเกตจริง ข้อสรุปเป็นการวิเคราะห์ ไม่ใช่ข้อเท็จจริง',
 tipDay:'{d}', tipPrice:'{b}: ฿{p}/100 มล. ({u} ต่อขวด){promo}', onPromo:' · มีโปรฯ', carried:' · ใช้ ราคาปกติ เดิม',
 days:'วัน', na:'–'
}};
window.MECH_I18N = {
 en:{price_off:'Price Off',lock:'Lock Price',knock:'Knock Price','7day':'7-day promotion',member:'Member price',nfor:'Multi-buy (N for ฿)',slab:'Slab price',bxgy:'Buy X get Y',stamp:'Stamp',gwp:'Gift with purchase',premium:'Premium',points:'Points / coins',pwp:'Purchase with purchase',basket:'Basket discount',preorder:'Pre-order',other:'Other'},
 th:{price_off:'ลดราคา',lock:'ล็อกราคา',knock:'น็อกราคา','7day':'โปรฯ 7 วัน',member:'ราคาสมาชิก',nfor:'ซื้อหลายชิ้นราคาพิเศษ',slab:'ราคาขั้นบันได',bxgy:'ซื้อ X แถม Y',stamp:'แสตมป์',gwp:'ซื้อครบรับของแถม',premium:'ของพรีเมียม',points:'แต้ม / เหรียญ',pwp:'แลกซื้อ',basket:'ส่วนลดท้ายบิล',preorder:'สั่งจองล่วงหน้า',other:'อื่น ๆ'}
};
window.METHOD_HTML = {
en:`<h3>Source</h3><ul>
<li>Internal MT promotion file extract ("MT Promotion data Oct 26"), import dates up to 8 Oct 2026. The raw file is not part of this site; only the cleaned fields below are.</li>
<li>Scope: Product Group = Coco, size 1000 ml (single, x2, x3). Malee rows tagged "All" cover both Green (coconut) and White (Namhom); rows tagged Green or Namhom are the same line. All coconut-water brands in the file at 1000 ml are competitors.</li>
<li>Only rows with Status = Actual and a start date on or before 8 Oct 2026 (file extract date{afterEx}). Plan and Cancel rows are dropped. Brochure, display, order-loading, file path and remark columns are not used (remark only to detect tourist deals).</li>
<li><b>Data ends 8 Oct 2026</b> (the file's last import date). Every series and view stops there; nothing is carried past it. Early October may still be missing promos that were not yet loaded.</li></ul>
<h3>Prices</h3><ul>
<li>Price Off, Lock, Knock, 7-day and member price: the Tier 1 detail is the promo price.</li>
<li>2-for / 3-for: detail ÷ N (flagged "Implied"). On multipacks, where the detail is at or below the pack regular price, it is read as the per-pack price.</li>
<li>Slab price: detail is the per-pack price at that tier (implied). Buy X get Y: regular price × X ÷ (X+Y) (implied).</li>
<li>Multipacks: pack price ÷ bottles = price per bottle. Per 100 ml = {p100}. Only like packs are compared; if the competitor has no record of the same pack, it shows "No matching pack".</li>
<li>Stamps, gifts, premiums, points, purchase-with-purchase and basket discounts: no unit price cut; the day stays at regular price. These still show on the calendar with their own label but are <b>not</b> counted as price-cut days.</li>
<li>Overlapping promos on the same day: the lowest non-tourist unit price is used and the day is marked as overlap.</li></ul>
<h3>Off-promo days</h3><ul>
<li>Days without a promo use the last clean regular price for the same retailer + channel + brand + pack. A line counts as present on any day within {stale} days of one of its rows (before or after), including rows whose regular price was flagged. On present days the regular price is the last clean regular price whose window ended within {stale} days, otherwise the nearest clean regular price after the day (within {stale} days). Days more than {stale} days from any row have no price.</li>
<li>"Not sold here" means <i>no record in the file</i> for that brand and pack at that retailer, not a confirmed delisting. Series are built over the full history and then clipped to the selected dates.</li></ul>
<h3>Anomalies (excluded from the index and the carry-forward)</h3><ul>
<li>Missing or impossible dates, end before start, {endYr}windows longer than 120 days: whole row excluded.</li>
<li>Regular price blank or outside the plausible band (฿{lo}–{hi} per 1000 ml bottle, scaled for packs), or more than {pct}% away from both the previous and the next regular prices of the same line (catches one-off values like a stamp-month regular price): regular price not used.</li>
<li>Promo price above regular price, under half of regular price, missing, or a carton price: promo price not used. The above/under-regular price test runs after the regular price checks: it uses the row's regular price only if that regular price passed the plausible-band and out-of-line tests; if the regular price is flagged, the promo price is checked against the plausible per-bottle range instead, and the price cut is measured against the list price in force (v8.1).</li>
<li>Tourist-only deals are labelled separately and excluded from the index unless "Include tourist deals" is ticked. Rows with the same retailer, channel, brand, pack, dates, regular price and Tier-1 mechanic/detail are counted once ({ndup} rows).</li></ul>
<h3>Index band and zones (provisional, derived from regular prices until Marketing sets a target)</h3><ul>
<li>For each retailer + channel + pack + competitor, the baseline is Malee's regular-price index vs that competitor: the median of (Malee regular price ÷ competitor regular price per 100 ml × 100) over days in the <b>selected date range</b> where both have a clean regular price (observed or carried); if there are fewer than 30 such days, the full history is used and the hover says so. The baseline, band, zones and KPIs recalculate whenever the dates change. Band = baseline ± {h} index points. In baht, the band is the Malee price per bottle that keeps the index in band: competitor price × band edge ÷ 100.</li>
<li>Every day where both brands have a known price (promo price or carried regular price) gets a daily index, including days when only one brand cut price. Days are: <b>within target</b> (green), <b>pricier than target</b> (above band, red) or <b>cheaper than target</b> (below band, blue); light = up to 5 points beyond the edge, dark = more than 5. Days without both prices are "no comparison" (grey hatch).</li>
<li><b>One definition of “on promo” everywhere: a price cut</b> = that day's unit price is below the regular price (price off, lock/knock price, multi-buy and buy-X-get-Y at their implied per-bottle price). Gifts, stamps, premiums and points are not price cuts. Reasons: pricier than target = competitor cut price, Malee didn't / both cut price, Malee shallower / neither cut price (regular-price gap) / Malee cut price, still above target; cheaper than target = Malee cut price, competitor didn't / both cut price, Malee deeper / neither cut price / competitor cut price, Malee still below target. The default-competitor match below uses the same price-cut days.</li>
<li>Zones always follow the main competitor (best calendar match unless you pick one). Changing it recalculates the band, zones and KPIs.</li></ul>
<h3>Default competitor</h3><ul>
<li>For each retailer + channel + pack, the default competitor (“best calendar match”) is the brand with the highest Jaccard overlap of <b>price-cut days</b> with Malee (shared price-cut days ÷ days either brand cut price) over {j0} – {j1}, using the same price-cut definition as everywhere else (unit price below regular price; gifts, stamps, premiums and points don't count). Ties go to more shared days, then more price-cut days. If no brand shares a single price-cut day with Malee in that window, the competitor with the most listed (priced) days in the same account is used and labelled <b>fallback (no promo overlap)</b>. You can override it in the Competitor filter.</li></ul>
<h3>Metrics</h3><ul>
<li>Price-cut days % = days with a price cut ÷ days with a known price. Average depth = day-weighted (1 − promo price ÷ regular price) on days with a price cut. Windows = distinct promo windows overlapping the dates. Index = Malee ÷ competitor per 100 ml × 100, averaged over days both are priced.</li></ul>
<h3>v7 additions: price cuts and best match</h3><ul>
<li><b>Price cut</b> = a day whose unit price is below the regular price (price off, lock/knock price, member price, multi-buy and buy-X-get-Y at their implied per-bottle price). Gifts, stamps, premiums and points still appear on the calendar with their own label but are not price cuts. Every "price-cut days %" on the site uses this one definition.</li>
<li><b>Best calendar match</b> (default main competitor) = for each retailer + channel + pack, the brand with the highest Jaccard overlap of price-cut days with Malee over the last 12 months of the file. If no brand shares a single price-cut day with Malee there, the brand with the most listed (priced) days in the account is used and labelled "fallback (no promo overlap)".</li></ul>
<h3>Strategic takeaways (verdict)</h3><ul>
<li>Tags per account (Malee vs its main competitor, comparable days in the selected dates): <b>Pricier than target most of the year</b> = at least 50% of days above the target band; <b>Mostly within target</b> = at least 50% of days within the band; otherwise <b>Mixed through the year</b>.</li>
<li>Problem types: <b>Promo problem</b> = pricier than target on 35% or more of days vs the main competitor, and also 35% or more vs the average competitor – a field-wide gap that comes from competitors cutting price more often or deeper (in these accounts Malee's list price is close to parity). <b>Competitor-specific gap</b> = pricier on 35% or more of days vs the main competitor but on less than 35% vs the average of all competitors. <b>List-price problem</b> = regular price index vs the average competitor of 104 or more and average price index of 106 or more, even if the account reads "within target" (the band is anchored to Malee's own usual gap, so it does not flag a steady premium).</li>
<li>Takeaways describe historical patterns and pose a strategy question; they are not day-to-day price instructions. Those will come with online price monitoring.</li></ul>
<h3>Scorecard: Malee vs the average competitor</h3><ul>
<li>Each account compares Malee with the <b>simple average of all competitors listed in that account</b> (selected dates and pack; not sales-weighted).</li>
<li><b>Price-cut days gap</b> = Malee price-cut days % − competitor average (pts). Higher is better. Green ≥ +5 · amber −8 to +5 · red &lt; −8.</li>
<li><b>Cut depth gap</b> = Malee average cut depth − competitor average depth (pts; competitors that never cut are left out). Higher is better. Green ≥ 0 · amber −5 to 0 · red &lt; −5.</li>
<li><b>Promo windows ratio</b> = Malee promo windows ÷ competitor average. Higher is better. Green ≥ 1.25 · amber 0.75–1.25 · red &lt; 0.75.</li>
<li><b>Regular price index</b> = median of Malee regular price ÷ average competitor regular price × 100. Lower is better. Green &lt; 102.5 · amber 102.5–104 · red ≥ 104.</li>
<li><b>Average price index</b> = average daily Malee price ÷ average competitor price × 100, promo prices included. Lower is better. Green &lt; 104 · amber 104–106 · red ≥ 106.</li>
<li><b>Pricier than target (vs average)</b> = share of days when that daily index is more than 5 pts above Malee's usual regular-price index. Lower is better. Green &lt; 15% · amber 15–35% · red ≥ 35%.</li>
<li>Cut-offs come from the natural breaks in the spread across {cutBase}. The most-used mechanic is shown without colour. <b>Few competitors</b> marks accounts with 2 or fewer competitors, where the average rests on very few brands.</li></ul>
<h3>Weekly index line (Price &amp; index tab)</h3><ul>
<li>The line is the weekly (Monday–Sunday) average of Malee's daily index vs the main competitor (Malee ÷ competitor per 100 ml × 100), using promo prices on promo days and the carried regular price otherwise.</li>
<li>The green band is the provisional target band for that account. Weeks whose average sits above the band are shaded red with a large red dot; below the band, blue. Hover a dot for the week, average prices, price-cut days and the main reason (the most common daily reason in that week). The dashed line is index 100 (price parity).</li></ul>
<h3>Mechanic mix labels</h3><ul>
<li>Each brand's bar shows its share of promo windows by mechanic. The biggest segment is labelled with its share and name; other mechanics at 20% or more get a smaller label (on phones the smaller labels show the share only; the colour legend names the mechanic).</li></ul>`,
th:`<h3>แหล่งข้อมูล</h3><ul>
<li>ไฟล์โปรโมชันช่องทางโมเดิร์นเทรดภายใน (ไฟล์ข้อมูลโปรโมชัน ต.ค. 26) วันที่นำเข้าล่าสุด 8 ต.ค. 2026 ไม่มีไฟล์ต้นฉบับอยู่ในเว็บนี้ มีเฉพาะข้อมูลที่ทำความสะอาดแล้วด้านล่าง</li>
<li>ขอบเขต: กลุ่มสินค้าน้ำมะพร้าว ขนาด 1000 มล. (ขวดเดี่ยว แพ็ก 2 และแพ็ก 3) แถวมาลีที่ระบุ "ทุกรสชาติ" ครอบคลุมทั้งสูตรเขียว (มะพร้าว) และสูตรขาว (น้ำหอม) แถวที่ระบุ "เขียว" หรือ "น้ำหอม" ถือเป็นสินค้าเดียวกัน คู่แข่งคือน้ำมะพร้าวทุกแบรนด์ในไฟล์ขนาด 1000 มล.</li>
<li>ใช้เฉพาะแถวที่มีสถานะ "เกิดขึ้นจริง" ที่เริ่มไม่เกิน 8 ต.ค. 2026 (วันที่ดึงข้อมูลของไฟล์{afterEx}) ตัดแถวสถานะ "แผน" และ "ยกเลิก" ออก ไม่ใช้คอลัมน์โบรชัวร์ ดิสเพลย์ การลงออเดอร์ ที่อยู่ไฟล์ และหมายเหตุ (ใช้หมายเหตุเพื่อหาดีลนักท่องเที่ยวเท่านั้น)</li>
<li><b>ข้อมูลสิ้นสุด 8 ต.ค. 2026</b> (วันที่นำเข้าล่าสุดของไฟล์) ทุกชุดข้อมูลหยุดที่วันนี้ ไม่มีการใช้ราคาต่อหลังจากนั้น ต้นเดือนตุลาคมอาจยังขาดโปรฯ ที่ยังไม่ได้บันทึก</li></ul>
<h3>ราคา</h3><ul>
<li>ลดราคา ล็อกราคา น็อกราคา โปรฯ 7 วัน และราคาสมาชิก: ใช้รายละเอียดขั้นที่ 1 เป็นราคาโปรฯ</li>
<li>ซื้อ 2 / 3 ชิ้นราคาพิเศษ: ราคา ÷ จำนวนชิ้น (ระบุว่า "คำนวณ") สำหรับแพ็กรวม ถ้าราคาไม่เกินราคาปกติของแพ็ก จะถือเป็นราคาต่อแพ็ก</li>
<li>ราคาขั้นบันได: ราคาต่อแพ็กในขั้นนั้น ซื้อ X แถม Y: ราคาปกติ × X ÷ (X+Y) (คำนวณ)</li>
<li>แพ็กรวม: ราคาแพ็ก ÷ จำนวนขวด = ราคาต่อขวด ราคาต่อ 100 มล. = {p100} เทียบเฉพาะแพ็กเดียวกัน ถ้าคู่แข่งไม่มีแพ็กเดียวกันจะแสดง "ไม่มีแพ็กที่เทียบกันได้"</li>
<li>แสตมป์ ของแถม ของพรีเมียม แต้ม แลกซื้อ และส่วนลดท้ายบิล: ไม่ลดราคาต่อหน่วย ราคาวันนั้นเท่ากับ ราคาปกติ ยังแสดงในปฏิทินพร้อมป้ายของตัวเอง แต่<b>ไม่</b>นับเป็นวันที่ลดราคา</li>
<li>โปรฯ ซ้อนกันในวันเดียว: ใช้ราคาต่อหน่วยต่ำสุดที่ไม่ใช่ดีลนักท่องเที่ยว และระบุว่าเป็นวันโปรฯ ซ้อน</li></ul>
<h3>วันที่ไม่มีโปรฯ</h3><ul>
<li>ใช้ ราคาปกติ ล่าสุดที่ถูกต้องของห้าง + ช่องทาง + แบรนด์ + แพ็กเดียวกัน ถือว่าสินค้ายังวางขายในวันที่ห่างจากแถวข้อมูลของสินค้านั้นไม่เกิน {stale} วัน (ก่อนหรือหลัง) รวมแถวที่ ราคาปกติ ถูกทำเครื่องหมายผิดปกติ ในวันดังกล่าวใช้ ราคาปกติ ล่าสุดที่ถูกต้องซึ่งสิ้นสุดไม่เกิน {stale} วัน ถ้าไม่มีใช้ ราคาปกติ ที่ถูกต้องครั้งถัดไป (ภายใน {stale} วัน) วันที่ห่างจากทุกแถวเกิน {stale} วันถือว่าไม่ทราบราคา</li>
<li>"ไม่มีขายที่นี่" หมายถึง <i>ไม่พบข้อมูลในไฟล์</i> ของแบรนด์และแพ็กนั้นที่ห้างนั้น ไม่ได้ยืนยันว่าเลิกขาย ข้อมูลรายวันคำนวณจากประวัติทั้งหมดก่อน แล้วจึงตัดตามช่วงวันที่ที่เลือก</li></ul>
<h3>ข้อมูลผิดปกติ (ไม่นำไปคิดดัชนีและไม่ใช้ต่อราคา)</h3><ul>
<li>วันที่ว่างหรือเป็นไปไม่ได้ วันสิ้นสุดก่อนวันเริ่ม {endYr}รอบโปรฯ ยาวเกิน 120 วัน: ตัดทั้งแถว</li>
<li>ราคาปกติ ว่าง หรืออยู่นอกช่วงที่สมเหตุสมผล (฿{lo}–{hi} ต่อขวด 1000 มล. ปรับตามแพ็ก) หรือต่างจาก ราคาปกติ ก่อนหน้าและถัดไปของสินค้าเดียวกันเกิน {pct}% (เช่น ราคาปกติ เดือนแสตมป์): ไม่ใช้ ราคาปกติ นั้น</li>
<li>ราคาโปรฯ สูงกว่า ราคาปกติ ต่ำกว่าครึ่งหนึ่งของ ราคาปกติ ไม่มีราคา หรือเป็นราคายกลัง: ไม่ใช้ราคาโปรฯ นั้น การทดสอบสูงกว่า/ต่ำกว่า ราคาปกติ ทำหลังการตรวจ ราคาปกติ: ใช้ ราคาปกติ ของแถวนั้นเฉพาะเมื่อ ราคาปกติ ผ่านการตรวจช่วงที่สมเหตุสมผลและการตรวจ ราคาปกติ ผิดแนวแล้ว ถ้า ราคาปกติ ถูกตั้งข้อสังเกต จะตรวจราคาโปรฯ กับช่วงราคาต่อขวดที่สมเหตุสมผลแทน และวัดการลดราคาเทียบกับราคาป้ายที่มีผลอยู่ (v8.1)</li>
<li>ดีลเฉพาะนักท่องเที่ยวแยกป้ายไว้ และไม่นำมาคิดดัชนี เว้นแต่จะติ๊ก "รวมดีลนักท่องเที่ยว" แถวที่มีห้าง ช่องทาง แบรนด์ แพ็ก วันที่ ราคาปกติ และกลไก/รายละเอียดขั้นที่ 1 เดียวกัน นับเพียงครั้งเดียว ({ndup} แถว)</li></ul>
<h3>กรอบดัชนีและโซน (ชั่วคราว คำนวณจากราคาปกติ จนกว่าฝ่ายการตลาดจะกำหนดเป้าหมาย)</h3><ul>
<li>ในแต่ละห้าง + ช่องทาง + แพ็ก + คู่แข่ง ค่ากลางคือดัชนีราคาปกติของมาลีเทียบคู่แข่งรายนั้น: มัธยฐานของ (ราคาปกติ มาลี ÷ ราคาปกติ คู่แข่ง ต่อ 100 มล. × 100) ในวันที่ทั้งคู่มี ราคาปกติ ที่ถูกต้อง (จริงหรือใช้ต่อ) <b>ภายในช่วงวันที่ที่เลือก</b> ถ้าน้อยกว่า 30 วันจะใช้ข้อมูลทั้งหมดและแจ้งในกล่องข้อความ ค่ากลาง กรอบ โซน และตัวชี้วัดคำนวณใหม่ทุกครั้งที่เปลี่ยนช่วงวันที่ กรอบ = ค่ากลาง ± {h} จุด ในหน่วยบาท กรอบคือราคามาลีต่อขวดที่ทำให้ดัชนีอยู่ในกรอบเป้าหมาย: ราคาคู่แข่ง × ขอบกรอบ ÷ 100</li>
<li>ทุกวันที่ทั้งสองแบรนด์มีราคา (ราคาโปรฯ หรือ ราคาปกติ ที่ใช้ต่อ) จะคำนวณดัชนีรายวัน รวมวันที่มีแบรนด์เดียวลดราคา แบ่งเป็น <b>อยู่ในกรอบเป้าหมาย</b> (เขียว) <b>แพงกว่าเป้าหมาย</b> (เหนือกรอบ แดง) หรือ <b>ถูกกว่าเป้าหมาย</b> (ใต้กรอบ น้ำเงิน) สีอ่อน = เกินขอบไม่เกิน 5 จุด สีเข้ม = เกิน 5 จุด วันที่ไม่มีราคาทั้งคู่ = "เทียบไม่ได้" (ลายเส้นสีเทา)</li>
<li><b>นิยาม “มีโปรฯ” ใช้แบบเดียวทั้งหมด = ลดราคา</b> คือราคาต่อหน่วยวันนั้นต่ำกว่า ราคาปกติ (ลดราคา ล็อกราคา ซื้อหลายชิ้น และซื้อ X แถม Y คิดเป็นราคาต่อขวด) ของแถม แสตมป์ ของพรีเมียม แต้ม ไม่นับเป็นการลดราคา สาเหตุ: แพงกว่าเป้าหมาย = คู่แข่งลดราคา มาลีไม่ลด / ลดราคาทั้งคู่ มาลีลดน้อยกว่า / ไม่มีใครลดราคา (ช่องว่างราคาปกติ) / มาลีลดราคาแล้วแต่ยังแพงกว่าเป้าหมาย ถูกกว่าเป้าหมาย = มาลีลดราคา คู่แข่งไม่ลด / ลดราคาทั้งคู่ มาลีลดลึกกว่า / ไม่มีใครลดราคา / คู่แข่งลดราคาแต่มาลียังถูกกว่าเป้าหมาย การเลือกคู่แข่งเริ่มต้นด้านล่างใช้วันที่ลดราคาแบบเดียวกัน</li>
<li>โซนอ้างอิงคู่แข่งหลักเสมอ (ปฏิทินตรงกันมากที่สุด เว้นแต่จะเลือกเอง) เมื่อเปลี่ยนคู่แข่งหลัก กรอบ โซน และตัวชี้วัดจะคำนวณใหม่</li></ul>
<h3>คู่แข่งเริ่มต้น</h3><ul>
<li>ในแต่ละห้าง + ช่องทาง + แพ็ก คู่แข่งเริ่มต้น (“ปฏิทินตรงกันที่สุด”) คือแบรนด์ที่มีค่าความซ้อนทับ Jaccard ของ<b>วันที่ลดราคา</b>กับมาลีสูงสุด (วันลดราคาที่ตรงกัน ÷ วันที่แบรนด์ใดแบรนด์หนึ่งลดราคา) ช่วง {j0} – {j1} ใช้นิยามการลดราคาเดียวกับส่วนอื่น (ราคาต่อหน่วยต่ำกว่า ราคาปกติ ของแถม แสตมป์ ของพรีเมียม แต้ม ไม่นับ) ถ้าเท่ากันเลือกแบรนด์ที่มีวันตรงกันมากกว่า แล้วจึงวันลดราคามากกว่า ถ้าไม่มีแบรนด์ใดมีวันลดราคาตรงกับมาลีเลยในช่วงนี้ จะใช้คู่แข่งที่มีวันวางขาย (มีราคา) มากที่สุดในห้าง-ช่องทางเดียวกัน และติดป้าย <b>สำรอง (ไม่มีวันโปรฯ ซ้อนกัน)</b> เปลี่ยนเองได้ที่ตัวกรองคู่แข่ง</li></ul>
<h3>ตัวชี้วัด</h3><ul>
<li>% วันที่ลดราคา = วันที่ราคาต่อหน่วยต่ำกว่า ราคาปกติ ÷ วันที่ทราบราคา ส่วนลดเฉลี่ย = (1 − ราคาโปรฯ ÷ ราคาปกติ) ถ่วงตามจำนวนวันที่ลดราคา จำนวนรอบ = รอบโปรฯ ที่อยู่ในช่วงวันที่ ดัชนี = ราคามาลี ÷ คู่แข่ง ต่อ 100 มล. × 100 เฉลี่ยเฉพาะวันที่มีราคาทั้งคู่</li></ul>
<h3>ส่วนที่เพิ่มใน v7: การลดราคาและคู่แข่งที่ตรงกันที่สุด</h3><ul>
<li><b>การลดราคา</b> = วันที่ราคาต่อหน่วยต่ำกว่า ราคาปกติ (ลดราคา ล็อก/น็อกราคา ราคาสมาชิก ซื้อหลายชิ้น และซื้อ X แถม Y คิดเป็นราคาต่อขวด) ของแถม แสตมป์ ของพรีเมียม และแต้ม ยังแสดงในปฏิทินพร้อมป้ายของตัวเอง แต่ไม่นับเป็นการลดราคา ทุก "% วันที่ลดราคา" ในเว็บใช้นิยามเดียวนี้</li>
<li><b>คู่แข่งที่ปฏิทินตรงกันที่สุด</b> (คู่แข่งหลักเริ่มต้น) = ในแต่ละห้าง + ช่องทาง + แพ็ก คือแบรนด์ที่มีค่าความซ้อนทับ Jaccard ของวันที่ลดราคากับมาลีสูงสุดใน 12 เดือนล่าสุดของไฟล์ ถ้าไม่มีแบรนด์ใดลดราคาตรงกับมาลีเลย จะใช้แบรนด์ที่มีวันวางขาย (มีราคา) มากที่สุดในห้าง-ช่องทางนั้น และติดป้าย "สำรอง (ไม่มีวันโปรฯ ซ้อนกัน)"</li></ul>
<h3>ข้อสรุปเชิงกลยุทธ์ (ข้อสรุป)</h3><ul>
<li>ป้ายของแต่ละห้าง-ช่องทาง (มาลีเทียบคู่แข่งหลัก วันที่เทียบได้ในช่วงที่เลือก): <b>แพงกว่าเป้าหมายเกือบทั้งปี</b> = อย่างน้อย 50% ของวันอยู่เหนือกรอบเป้าหมาย · <b>ส่วนใหญ่อยู่ในกรอบเป้าหมาย</b> = อย่างน้อย 50% อยู่ในกรอบ · นอกนั้น <b>ผสมตลอดปี</b></li>
<li>ประเภทปัญหา: <b>ปัญหาด้านโปรโมชัน</b> = แพงกว่าเป้าหมาย 35% ของวันขึ้นไปเมื่อเทียบคู่แข่งหลัก และ 35% ขึ้นไปเมื่อเทียบค่าเฉลี่ยคู่แข่งด้วย – เป็นช่องว่างทั้งตลาดที่มาจากคู่แข่งลดราคาบ่อยกว่าหรือลึกกว่า (ในห้าง-ช่องทางเหล่านี้ราคาป้ายมาลีใกล้เคียงคู่แข่ง) · <b>ช่องว่างเฉพาะคู่แข่งรายเดียว</b> = แพงกว่า 35% ของวันขึ้นไปเมื่อเทียบคู่แข่งหลัก แต่น้อยกว่า 35% เมื่อเทียบค่าเฉลี่ยคู่แข่งทั้งหมด · <b>ปัญหาราคาป้าย</b> = ดัชนีราคาปกติเทียบค่าเฉลี่ยคู่แข่ง 104 ขึ้นไป และดัชนีราคาเฉลี่ย 106 ขึ้นไป แม้จะดู "อยู่ในกรอบเป้าหมาย" (กรอบอิงส่วนต่างปกติของมาลีเอง จึงไม่จับส่วนต่างราคาที่สูงอย่างสม่ำเสมอ)</li>
<li>ข้อสรุปอธิบายรูปแบบในอดีตและตั้งคำถามเชิงกลยุทธ์ ไม่ใช่คำสั่งปรับราคารายวัน ซึ่งจะมาพร้อมการติดตามราคาออนไลน์</li></ul>
<h3>สกอร์การ์ด: มาลีเทียบค่าเฉลี่ยคู่แข่ง</h3><ul>
<li>แต่ละห้าง-ช่องทางเทียบมาลีกับ<b>ค่าเฉลี่ยอย่างง่ายของคู่แข่งทุกรายในห้าง-ช่องทางนั้น</b> (ตามวันที่และแพ็กที่เลือก ไม่ถ่วงน้ำหนักยอดขาย)</li>
<li><b>ส่วนต่างวันลดราคา</b> = % วันลดราคาของมาลี − ค่าเฉลี่ยคู่แข่ง (จุด) สูง = ดี เขียว ≥ +5 · เหลือง −8 ถึง +5 · แดง &lt; −8</li>
<li><b>ส่วนต่างความลึกส่วนลด</b> = ส่วนลดเฉลี่ยของมาลี − ค่าเฉลี่ยคู่แข่ง (จุด; ไม่นับคู่แข่งที่ไม่เคยลดราคา) สูง = ดี เขียว ≥ 0 · เหลือง −5 ถึง 0 · แดง &lt; −5</li>
<li><b>สัดส่วนรอบโปรฯ</b> = รอบโปรฯ มาลี ÷ ค่าเฉลี่ยคู่แข่ง สูง = ดี เขียว ≥ 1.25 · เหลือง 0.75–1.25 · แดง &lt; 0.75</li>
<li><b>ดัชนีราคาปกติ</b> = มัธยฐานของ ราคาปกติ มาลี ÷ ราคาปกติ เฉลี่ยคู่แข่ง × 100 ต่ำ = ดี เขียว &lt; 102.5 · เหลือง 102.5–104 · แดง ≥ 104</li>
<li><b>ดัชนีราคาเฉลี่ย</b> = ราคามาลีรายวันเฉลี่ย ÷ ราคาเฉลี่ยคู่แข่ง × 100 รวมราคาโปรฯ ต่ำ = ดี เขียว &lt; 104 · เหลือง 104–106 · แดง ≥ 106</li>
<li><b>แพงกว่าเป้าหมาย (เทียบค่าเฉลี่ย)</b> = สัดส่วนวันที่ดัชนีรายวันนั้นสูงกว่าดัชนีราคาปกติของมาลีเกิน 5 จุด ต่ำ = ดี เขียว &lt; 15% · เหลือง 15–35% · แดง ≥ 35%</li>
<li>ค่าตัดสีมาจากจุดแบ่งตามธรรมชาติของการกระจายใน {cutBase} กลไกที่ใช้บ่อยแสดงโดยไม่ใส่สี <b>คู่แข่งน้อย</b> = ห้าง-ช่องทางที่มีคู่แข่ง 2 รายหรือน้อยกว่า ค่าเฉลี่ยจึงอิงแบรนด์น้อยมาก</li></ul>
<h3>เส้นดัชนีรายสัปดาห์ (แท็บราคาและดัชนี)</h3><ul>
<li>เส้นคือค่าเฉลี่ยรายสัปดาห์ (จันทร์–อาทิตย์) ของดัชนีรายวันของมาลีเทียบคู่แข่งหลัก (มาลี ÷ คู่แข่ง ต่อ 100 มล. × 100) ใช้ราคาโปรฯ ในวันที่มีโปรฯ และ ราคาปกติ ที่ใช้ต่อในวันอื่น</li>
<li>แถบสีเขียวคือกรอบเป้าหมายชั่วคราวของห้าง-ช่องทางนั้น สัปดาห์ที่ค่าเฉลี่ยอยู่เหนือกรอบจะแรเงาแดงพร้อมจุดแดงใหญ่ ใต้กรอบเป็นสีน้ำเงิน ชี้ที่จุดเพื่อดูสัปดาห์ ราคาเฉลี่ย วันลดราคา และสาเหตุหลัก (สาเหตุรายวันที่พบบ่อยที่สุดในสัปดาห์นั้น) เส้นประคือดัชนี 100 (ราคาเท่ากัน)</li></ul>
<h3>ป้ายในกราฟรูปแบบโปรโมชัน</h3><ul>
<li>แถบของแต่ละแบรนด์แสดงสัดส่วนรอบโปรฯ แยกตามกลไก ส่วนที่ใหญ่ที่สุดมีป้ายบอก % และชื่อกลไก กลไกอื่นที่มี 20% ขึ้นไปมีป้ายขนาดเล็ก (บนมือถือป้ายเล็กแสดงเฉพาะ % ดูชื่อกลไกจากคำอธิบายสี)</li></ul>`
};

// ---------- v7.4 additions / overrides ----------
Object.assign(window.I18N.en, {
  perYear: 'year', perPeriod: 'period',
  per_m3: 'the last 3 months', per_m6: 'the last 6 months', per_m12: 'the last 12 months', per_all: 'the full file period', per_custom: 'the selected period',
  vHead3: 'Over {per} ({dr}), Malee was pricier than target on at least half of comparable days in {n} account(s), each vs its main competitor: {lanes}.',
  vHeadNone3: 'Over {per} ({dr}), no account was pricier than target on at least half of comparable days vs its main competitor.',
  vHeadOften: 'Malee was also often pricier than target (35–49% of days) in {n} account(s): {lanes}.', vHeadOften2: 'Malee was often pricier than target (35–49% of days) in {n} account(s): {lanes}.',
  vCount: '{t} account(s) compared: {p} pricier on ≥50% of days · {o} pricier on 35–49% · {l} list-price premium only · {r} with no problem flagged.',
  vList: '<b>List-price problem</b> (pricier than target on under 35% of days vs the main competitor, but a {lo}–{hi}% list premium over the average competitor): {lanes}.',
  vRest: 'Other accounts with no problem flagged: {n} ({w} mostly within target, {m} mixed).',
  tag_pricey: 'Pricier than target most of the {per}', tag_often: 'Often pricier than target (35–49% of days)', tag_within: 'Mostly within target', tag_mixed: 'Mixed through the {per}',
  vRule2: 'Tags (vs the main competitor, share of comparable days): "Pricier than target most of the period" = at least 50% above the target band; "Often pricier" = 35–49% above; "Mostly within target" = at least 50% within; otherwise "Mixed". Promo and competitor-specific problems cover exactly the accounts tagged "most of the period" or "often"; list-price problems cover accounts below 35% with a list premium. Shares use largest-remainder rounding; days are not sales-weighted.',
  laneHead: 'Pricier than target on {p}% of days vs {c} (main competitor), main reason: {r}.',
  laneHeadOk: 'Within target on {p}% of days vs {c} (main competitor).',
  patPromo: 'List price is at parity with the average competitor (regular-price index vs average {rsp}), but {c} cut price on {cp} of days vs Malee {mp}, so Malee was pricier than target on {p}% of days vs {c}.',
  asOf: 'Data as of {d}',
  vFiltNote: 'The verdict, scorecard, alerts and account table use all actual promos (price-cut based, tourist-only deals excluded); the Mechanic and Tourist filters do not change them.',
  filtNote: 'Mechanic filter applies to the Promo calendar bars, Mechanic mix and Data table. Tourist deals apply to the Promo calendar, Price & index, Mechanic mix and Data table. The Overview ignores both.',
  reconTitle: 'Why the same account shows different numbers',
  recon: 'The verdict and the account table compare Malee with the account\'s main competitor; the scorecard compares it with the simple average of all competitors there. The regular-price index uses list prices (regular price) only; the average price index includes promo prices.',
  reconEx: 'Example – {lane}: pricier than target on {p}% of days vs {c} (main competitor) but {pa}% vs the average of {n} competitor(s); regular-price index {rsp} and average price index {avg} vs the average; average price index {ai} vs {c}.',
  reconSc: 'Every number here is vs the average of all competitors in the account. The verdict and account table use the main competitor instead, so their % and index values differ.',
  reconTbl: 'Shares, reasons and the index here are vs the account\'s main competitor (index = average daily price per 100 ml incl. promos). The scorecard above uses the average of all competitors, so its values differ.',
  vsAvgShort: 'vs avg of competitors', vsMainShort: 'vs main competitor',
  sc_gCut: 'Price-cut days gap', sc_gDep: 'Cut depth gap', sc_rWin: 'Promo windows ratio', sc_rsp: 'Regular-price index (regular price)', sc_avg: 'Average price index (incl. promos)', sc_pricier: 'Pricier than target',
  thZones: 'Within / pricier / cheaper than target (vs main)', thIdx: 'Avg price index vs main (incl. promos)', thPD: 'Price-cut days M / C', thReason: 'Main reason (pricier days)',
  colsAll: 'Show all columns', colsKey: 'Show key columns only',
  olap: 'Promo overlap {p}%',
  olapTip: 'Promo overlap = days when both Malee and {c} cut price, as a share of days when either did (Jaccard), {w}: {p}% (shared price-cut days: {s}). The best calendar match is the competitor with the highest overlap.',
  tip_thLane: 'Account = one retailer + channel (for example Tops · Super).',
  tip_thComp: 'Main competitor for the account: best price-cut calendar match (highest promo overlap) unless you pick one in the filters.',
  tip_thBand: 'Provisional target band: Malee\'s usual regular-price index vs this competitor ± 5 pts, also shown in ฿ per bottle.',
  tip_thZones: 'Share of comparable days (both brands priced) within, above (pricier) and below (cheaper) the target band, vs the main competitor.',
  tip_thReason: 'Most common reason on days Malee was pricier than target, and its share of all comparable days.',
  tip_thPD: 'Share of days with a price cut (unit price below regular price): Malee / main competitor.',
  tip_thDepth: 'Average cut depth below regular price on price-cut days: Malee / main competitor.',
  tip_thWin: 'Number of promo windows that ran in the dates: Malee / main competitor.',
  tip_thMech: 'Most used promo mechanic: Malee / main competitor.',
  tip_thIdx: 'Average daily price index vs the main competitor: Malee ÷ competitor per 100 ml × 100, promo prices included. Above 100 = Malee dearer.',
  tip_thDays: 'Days when both brands had a price for the same pack.',
  tip_thStatus: 'Quick read of the account from the numbers to the left.',
  glTitle: 'Glossary',
  gl: '<b>M / C</b> = Malee / main competitor · <b>pts</b> = percentage points · <b>Regular price</b> = regular shelf (list) price · <b>CVS</b> = convenience store · <b>Hyper</b> = hypermarket · <b>Super</b> = supermarket · <b>Account</b> = one retailer + channel · <b>Index</b> = Malee ÷ competitor price per 100 ml × 100 (above 100 = Malee dearer) · <b>Promo overlap</b> = share of price-cut days the two brands have in common',
  mixDots: 'Brand dots:', dotMalee: 'Malee', dotMain: 'Main competitor in a selected account', dotOther: 'Other competitor',
  compCap: 'Main competitors', depthY: 'Number of promo windows', depthX: 'Discount depth vs regular price',
  depthN: 'Windows with a unit price cut in the selected retailers and dates: Malee {m}, main competitors {c}.',
  tipLane: 'Account',
  aDearer: 'Malee average price index {i} vs {c} (promo prices included): dearer per 100 ml on comparable days.',
  ch_note: ''
});
Object.assign(window.I18N.th, {
  perYear: 'ทั้งปี', perPeriod: 'ช่วงที่เลือก',
  per_m3: 'ช่วง 3 เดือนล่าสุด', per_m6: 'ช่วง 6 เดือนล่าสุด', per_m12: 'ช่วง 12 เดือนล่าสุด', per_all: 'ตลอดช่วงข้อมูลในไฟล์', per_custom: 'ช่วงวันที่ที่เลือก',
  vHead3: 'ใน{per} ({dr}) มาลีแพงกว่าเป้าหมายอย่างน้อยครึ่งหนึ่งของวันที่เทียบได้ใน {n} ห้าง-ช่องทาง (แต่ละแห่งเทียบคู่แข่งหลัก): {lanes}',
  vHeadNone3: 'ใน{per} ({dr}) ไม่มีห้าง-ช่องทางใดที่แพงกว่าเป้าหมายอย่างน้อยครึ่งหนึ่งของวันที่เทียบได้เมื่อเทียบคู่แข่งหลัก',
  vHeadOften: 'และยังแพงกว่าเป้าหมายบ่อย (35–49% ของวัน) อีก {n} ห้าง-ช่องทาง: {lanes}', vHeadOften2: 'แต่มาลีแพงกว่าเป้าหมายบ่อย (35–49% ของวัน) ใน {n} ห้าง-ช่องทาง: {lanes}',
  vCount: 'เทียบทั้งหมด {t} ห้าง-ช่องทาง: แพงกว่าเป้า ≥50% ของวัน {p} · แพงกว่าเป้า 35–49% {o} · ราคาป้ายสูงอย่างเดียว {l} · ไม่พบปัญหา {r}',
  vList: '<b>ปัญหาราคาป้าย</b> (แพงกว่าเป้าหมายน้อยกว่า 35% ของวันเมื่อเทียบคู่แข่งหลัก แต่ราคาป้ายสูงกว่าค่าเฉลี่ยคู่แข่ง {lo}–{hi}%): {lanes}',
  vRest: 'ไม่พบปัญหาในอีก {n} ห้าง-ช่องทาง (ส่วนใหญ่อยู่ในกรอบเป้าหมาย {w} · ผสม {m})',
  tag_pricey: 'แพงกว่าเป้าหมายเกือบตลอด{per}', tag_often: 'แพงกว่าเป้าหมายบ่อย (35–49% ของวัน)', tag_within: 'ส่วนใหญ่อยู่ในกรอบเป้าหมาย', tag_mixed: 'ผสมตลอด{per}',
  vRule2: 'ป้าย (เทียบคู่แข่งหลัก สัดส่วนจากวันที่เทียบได้): "แพงกว่าเป้าหมายเกือบตลอดช่วง" = อยู่เหนือกรอบเป้าหมายอย่างน้อย 50% · "แพงกว่าเป้าหมายบ่อย" = เหนือกรอบ 35–49% · "ส่วนใหญ่อยู่ในกรอบเป้าหมาย" = อยู่ในกรอบอย่างน้อย 50% · นอกนั้น "ผสม" ปัญหาด้านโปรโมชันและช่องว่างเฉพาะคู่แข่งรายเดียวครอบคลุมเฉพาะห้าง-ช่องทางที่ติดป้าย "เกือบตลอดช่วง" หรือ "บ่อย" ส่วนปัญหาราคาป้ายครอบคลุมห้าง-ช่องทางที่ต่ำกว่า 35% แต่ราคาป้ายสูง ปัดเศษแบบเศษเหลือมากสุด ไม่ได้ถ่วงน้ำหนักตามยอดขาย',
  laneHead: 'แพงกว่าเป้าหมาย {p}% ของวัน เทียบ {c} (คู่แข่งหลัก) สาเหตุหลัก: {r}',
  laneHeadOk: 'อยู่ในกรอบเป้าหมาย {p}% ของวัน เทียบ {c} (คู่แข่งหลัก)',
  patPromo: 'ราคาป้ายใกล้เคียงค่าเฉลี่ยคู่แข่ง (ดัชนีราคาปกติเทียบค่าเฉลี่ย {rsp}) แต่ {c} ลดราคา {cp} ของวัน เทียบกับมาลี {mp} มาลีจึงแพงกว่าเป้าหมายใน {p}% ของวัน',
  asOf: 'ข้อมูล ณ {d}',
  vFiltNote: 'ข้อสรุป สกอร์การ์ด การแจ้งเตือน และตารางรายห้าง-ช่องทาง ใช้โปรฯ ที่เกิดขึ้นจริงทั้งหมด (อิงการลดราคา ไม่รวมดีลสำหรับนักท่องเที่ยว) ตัวกรองกลไกโปรฯ และดีลนักท่องเที่ยวไม่มีผลกับส่วนนี้',
  filtNote: 'ตัวกรองกลไกโปรฯ มีผลกับแถบในปฏิทินโปรฯ รูปแบบโปรโมชัน และตารางข้อมูล ตัวเลือกดีลนักท่องเที่ยวมีผลกับปฏิทินโปรฯ ราคาและดัชนี รูปแบบโปรโมชัน และตารางข้อมูล หน้าภาพรวมไม่ใช้ทั้งสองตัวกรอง',
  reconTitle: 'ทำไมห้าง-ช่องทางเดียวกันจึงมีตัวเลขต่างกัน',
  recon: 'ข้อสรุปและตารางรายห้าง-ช่องทางเทียบมาลีกับคู่แข่งหลักของห้าง-ช่องทางนั้น ส่วนสกอร์การ์ดเทียบกับค่าเฉลี่ยอย่างง่ายของคู่แข่งทุกราย ดัชนีราคาปกติใช้เฉพาะราคาป้าย (ราคาปกติ) ส่วนดัชนีราคาเฉลี่ยรวมราคาโปรฯ',
  reconEx: 'ตัวอย่าง – {lane}: แพงกว่าเป้าหมาย {p}% ของวันเมื่อเทียบ {c} (คู่แข่งหลัก) แต่ {pa}% เมื่อเทียบค่าเฉลี่ยคู่แข่ง {n} ราย · ดัชนีราคาปกติ {rsp} และดัชนีราคาเฉลี่ย {avg} เทียบค่าเฉลี่ย · ดัชนีราคาเฉลี่ย {ai} เทียบ {c}',
  reconSc: 'ทุกตัวเลขในตารางนี้เทียบกับค่าเฉลี่ยคู่แข่งทุกรายในห้าง-ช่องทาง ข้อสรุปและตารางรายห้าง-ช่องทางใช้คู่แข่งหลักแทน ค่า % และดัชนีจึงต่างกัน',
  reconTbl: 'สัดส่วน สาเหตุ และดัชนีในตารางนี้เทียบกับคู่แข่งหลักของห้าง-ช่องทาง (ดัชนี = ราคาเฉลี่ยรายวันต่อ 100 มล. รวมราคาโปรฯ) สกอร์การ์ดด้านบนใช้ค่าเฉลี่ยคู่แข่งทุกราย ค่าจึงต่างกัน',
  vsAvgShort: 'เทียบค่าเฉลี่ยคู่แข่ง', vsMainShort: 'เทียบคู่แข่งหลัก',
  sc_gCut: 'ส่วนต่างวันลดราคา', sc_gDep: 'ส่วนต่างความลึกส่วนลด', sc_rWin: 'สัดส่วนรอบโปรฯ', sc_rsp: 'ดัชนีราคาปกติ (ราคาปกติ)', sc_avg: 'ดัชนีราคาเฉลี่ย (รวมโปรฯ)', sc_pricier: 'แพงกว่าเป้าหมาย',
  thZones: 'ในกรอบ / แพงกว่า / ถูกกว่าเป้า (เทียบคู่แข่งหลัก)', thIdx: 'ดัชนีราคาเฉลี่ยเทียบคู่แข่งหลัก (รวมโปรฯ)', thPD: 'วันลดราคา ม. / ค.', thReason: 'สาเหตุหลัก (วันที่แพงกว่า)',
  colsAll: 'แสดงทุกคอลัมน์', colsKey: 'แสดงเฉพาะคอลัมน์หลัก',
  olap: 'วันโปรฯ ตรงกัน {p}%',
  olapTip: 'วันโปรฯ ตรงกัน = จำนวนวันที่ทั้งมาลีและ {c} ลดราคาพร้อมกัน หารด้วยจำนวนวันที่ฝ่ายใดฝ่ายหนึ่งลดราคา (ดัชนีความซ้อนทับ) {w}: {p}% ({s} วันที่ตรงกัน) คู่แข่งที่ปฏิทินตรงกันที่สุดคือรายที่มีค่านี้สูงสุด',
  tip_thLane: 'ห้าง-ช่องทาง = ห้างหนึ่งแห่ง + ช่องทางหนึ่ง (เช่น Tops · ซูเปอร์มาร์เก็ต)',
  tip_thComp: 'คู่แข่งหลักของห้าง-ช่องทาง: แบรนด์ที่วันลดราคาตรงกับมาลีมากที่สุด เว้นแต่จะเลือกเองในตัวกรอง',
  tip_thBand: 'กรอบเป้าหมายชั่วคราว: ดัชนีราคาปกติตามปกติของมาลีเทียบคู่แข่งรายนี้ ± 5 จุด แสดงเป็นบาทต่อขวดด้วย',
  tip_thZones: 'สัดส่วนวันที่เทียบได้ (มีราคาทั้งสองแบรนด์) ที่อยู่ในกรอบ เหนือกรอบ (แพงกว่า) และใต้กรอบ (ถูกกว่า) เมื่อเทียบคู่แข่งหลัก',
  tip_thReason: 'สาเหตุที่พบบ่อยที่สุดในวันที่มาลีแพงกว่าเป้าหมาย และสัดส่วนจากวันที่เทียบได้ทั้งหมด',
  tip_thPD: 'สัดส่วนวันที่ลดราคา (ราคาต่อหน่วยต่ำกว่า ราคาปกติ): มาลี / คู่แข่งหลัก',
  tip_thDepth: 'ส่วนลดเฉลี่ยจาก ราคาปกติ ในวันที่ลดราคา: มาลี / คู่แข่งหลัก',
  tip_thWin: 'จำนวนรอบโปรฯ ในช่วงวันที่: มาลี / คู่แข่งหลัก',
  tip_thMech: 'กลไกโปรฯ ที่ใช้บ่อยที่สุด: มาลี / คู่แข่งหลัก',
  tip_thIdx: 'ดัชนีราคารายวันเฉลี่ยเทียบคู่แข่งหลัก: มาลี ÷ คู่แข่ง ต่อ 100 มล. × 100 รวมราคาโปรฯ เกิน 100 = มาลีแพงกว่า',
  tip_thDays: 'จำนวนวันที่ทั้งสองแบรนด์มีราคาของแพ็กเดียวกัน',
  tip_thStatus: 'สรุปสั้น ๆ จากตัวเลขทางซ้าย',
  glTitle: 'อภิธานศัพท์',
  gl: '<b>ม. / ค.</b> = มาลี / คู่แข่งหลัก · <b>จุด</b> = จุดเปอร์เซ็นต์ · <b>ราคาปกติ</b> = ราคาปกติบนชั้นวาง (ราคาป้าย) · <b>ร้านสะดวกซื้อ</b> = ช่องทาง CVS · <b>ไฮเปอร์มาร์เก็ต</b> = ห้างขนาดใหญ่ · <b>ห้าง-ช่องทาง</b> = ห้างหนึ่งแห่ง + ช่องทางหนึ่ง · <b>ดัชนี</b> = ราคามาลี ÷ คู่แข่ง ต่อ 100 มล. × 100 (เกิน 100 = มาลีแพงกว่า) · <b>วันโปรฯ ตรงกัน</b> = สัดส่วนวันลดราคาที่สองแบรนด์มีร่วมกัน',
  mixDots: 'จุดสีแบรนด์:', dotMalee: 'มาลี', dotMain: 'คู่แข่งหลักในห้าง-ช่องทางที่เลือก', dotOther: 'คู่แข่งอื่น',
  compCap: 'คู่แข่งหลัก', depthY: 'จำนวนรอบโปรฯ', depthX: 'ความลึกส่วนลดจาก ราคาปกติ',
  depthN: 'จำนวนรอบโปรฯ ที่ลดราคาต่อหน่วย ในห้างและช่วงวันที่ที่เลือก: มาลี {m} รอบ คู่แข่งหลัก {c} รอบ',
  tipLane: 'ห้าง-ช่องทาง',
  aDearer: 'ดัชนีราคาเฉลี่ยของมาลี {i} เทียบ {c} (รวมราคาโปรฯ): แพงกว่าต่อ 100 มล. ในวันที่เทียบได้',
  ch_note: ''
});
// Thai display maps for raw file values (channels, variants, raw mechanic names, detail snippets, anomaly texts)
window.TH_DATA = {
  chn: { Super: 'ซูเปอร์มาร์เก็ต', Hyper: 'ไฮเปอร์มาร์เก็ต', CVS: 'ร้านสะดวกซื้อ', Wholesale: 'ค้าส่ง', Delivery: 'เดลิเวอรี', Online: 'ออนไลน์' },
  variant: { All: 'ทุกรสชาติ', Green: 'เขียว', Namhom: 'น้ำหอม', 'Coco Roast': 'มะพร้าวคั่ว' },
  mraw: { 'Price Off': 'ลดราคา', '2 For xx': 'ซื้อ 2 ชิ้นราคาพิเศษ', '3 For xx': 'ซื้อ 3 ชิ้นราคาพิเศษ', 'Lock Price': 'ล็อกราคา', 'Buy 2 get 1': 'ซื้อ 2 แถม 1', 'Buy 3 get 1': 'ซื้อ 3 แถม 1', 'BOGO': 'ซื้อ 1 แถม 1',
    'Slab Price 2': 'ราคาขั้นบันได (2 ชิ้น)', 'Slab Price 3': 'ราคาขั้นบันได (3 ชิ้น)', '7 days promotion': 'โปรฯ 7 วัน', 'Discount xx Baht': 'ส่วนลดเป็นบาท', 'Stamp Campaign': 'แคมเปญแสตมป์',
    'Earn Point': 'สะสมแต้ม', 'GWP': 'ซื้อครบรับของแถม', 'Knock Price': 'น็อกราคา', 'Premium': 'ของพรีเมียม', 'Price Off Only Member': 'ลดราคาเฉพาะสมาชิก',
    'Buy 499 THB get 30 point': 'ซื้อครบ 499 บาท รับ 30 แต้ม', 'Coin Campaign': 'แคมเปญเหรียญ', 'Preorder': 'สั่งจองล่วงหน้า' },
  anom: [
    [/^Missing day\/month$/, 'ไม่มีวันหรือเดือน'],
    [/^End date before start date$/, 'วันสิ้นสุดอยู่ก่อนวันเริ่ม'],
    [/^RSP (\d+(?:\.\d+)?) outside plausible band (\d+)-(\d+)$/, 'ราคาปกติ $1 อยู่นอกช่วงที่สมเหตุสมผล $2–$3 บาท'],
    [/^RSP (\d+(?:\.\d+)?) out of line with neighbouring RSPs \((\d+) before, (\d+) after\)$/, 'ราคาปกติ $1 ไม่สอดคล้องกับ ราคาปกติ ช่วงข้างเคียง (ก่อนหน้า $2 · หลังจากนั้น $3)'],
    [/^Blank RSP$/, 'ไม่มี ราคาปกติ'],
    [/^Unit price (\d+(?:\.\d+)?) implausible$/, 'ราคาต่อหน่วย $1 ไม่สมเหตุสมผล'],
    [/^Size missing \(0\) - cannot tell which pack$/, 'ไม่ระบุขนาด (0) จึงระบุแพ็กไม่ได้'],
    [/^End year (\d+)$/, 'ปีที่สิ้นสุดเป็น $1 (น่าจะพิมพ์ผิด)'],
    [/^Carton price, not a shelf price$/, 'เป็นราคาต่อลัง ไม่ใช่ราคาบนชั้นวาง'],
    [/^Promo price (\d+(?:\.\d+)?) above RSP (\d+(?:\.\d+)?)$/, 'ราคาโปรฯ $1 สูงกว่า ราคาปกติ $2'],
    [/^Buy-X-get-Y without a usable RSP$/, 'ซื้อ X แถม Y แต่ไม่มี ราคาปกติ ที่ใช้คำนวณได้'],
    [/^Implied unit price (\d+(?:\.\d+)?) is under half of RSP (\d+(?:\.\d+)?)$/, 'ราคาต่อหน่วยที่คำนวณได้ $1 ต่ำกว่าครึ่งหนึ่งของ ราคาปกติ $2'],
    [/^Unusually long window \((\d+) days\)$/, 'ช่วงโปรฯ ยาวผิดปกติ ($1 วัน)']
  ],
  detail: [
    [/(\d+)\s*get\s*(\d+)\s*THB/gi, 'ซื้อ $1 รับ $2 บาท'], [/Buy (\d+) pcs get stamp (\d+) THB/gi, 'ซื้อ $1 ชิ้น รับแสตมป์ $2 บาท'], [/Buy (\d+) get (\d+) coins/gi, 'ซื้อ $1 รับ $2 เหรียญ'],
    [/(\d+)\s*get\s*(\d+)/gi, 'ซื้อ $1 แถม $2'], [/per (ctn|carton)/gi, 'ต่อลัง'], [/(\d+)\s*Points?\b/gi, '$1 แต้ม'], [/\bPoints?\b/gi, 'แต้ม'], [/\bNH (\d)/g, 'NH (สูตรน้ำหอม) $1'], [/\/ Coco (\d)/g, '/ Coco (สูตรมะพร้าว) $1'], [/(\d)L\b/g, '$1 ลิตร'], [/CZY/g, 'CZY (แบรนด์แก้ว)'], [/\bOnly Member\b/gi, 'เฉพาะสมาชิก'], [/\bOnly\b/gi, 'เฉพาะ'], [/\bpacks?\b/gi, 'แพ็ก'], [/\bcoins?\b/gi, 'เหรียญ'], [/\bTHB\b/g, 'บาท']
  ]
};
/* v7.4 method additions */
window.METHOD_HTML.en += `<h3>v7.4 changes</h3><ul>
<li><b>Verdict period:</b> the takeaway sentence names the selected range (last 3 / 6 / 12 months, full history or custom dates) and its dates. Data as of 8 Oct 2026.</li>
<li><b>Tags:</b> Pricier = pricier than target on ≥50% of comparable days · <b>Often pricier</b> = 35–49% · Within target = within on ≥50% · otherwise Mixed. A account tagged Pricier or Often pricier is the same account that gets a promo or competitor-specific problem type, so tags, problem lists and counts always agree.</li>
<li><b>Two baselines:</b> account cards and the by-retailer table compare Malee with the account's <b>main competitor</b>; the scorecard compares Malee with the <b>average of all competitors</b> in the account. The regular-price index (regular price only) and the average price index (including promos) are different measures. That is why the same account can show different numbers; each number is labelled with its baseline.</li>
<li><b>Promo overlap</b> (formerly "J"): share of days on which either brand cut price that both cut price (Jaccard). Shown only when there is a matched competitor with some overlap.</li>
<li><b>Filter scope:</b> the mechanic and tourist filters apply to the Calendar, Price &amp; index, Mechanic mix, Anomalies and Data tabs. The Overview (verdict, scorecard, table) always uses all mechanics and excludes tourist-only deals, so the strategic read does not change with those filters.</li>
<li><b>Cache version:</b> files load with a version tag (now <code>?v={ver}</code>) so browsers fetch the new version after an update.</li></ul>`;
window.METHOD_HTML.th += `<h3>ส่วนที่เปลี่ยนใน v7.4</h3><ul>
<li><b>ช่วงเวลาในข้อสรุป:</b> ประโยคข้อสรุปจะระบุช่วงที่เลือก (3 / 6 / 12 เดือนล่าสุด ข้อมูลทั้งหมด หรือช่วงวันที่กำหนดเอง) พร้อมวันที่ ข้อมูล ณ 8 ต.ค. 2026</li>
<li><b>ป้ายสถานะ:</b> แพงกว่าเป้า = แพงกว่าเป้าหมาย ≥50% ของวันที่เทียบได้ · <b>แพงกว่าเป้าบ่อย</b> = 35–49% · อยู่ในกรอบ = อยู่ในกรอบ ≥50% · นอกนั้น = ผสม ห้าง-ช่องทางที่ได้ป้ายแพงกว่าเป้าหรือแพงกว่าเป้าบ่อย คือกลุ่มเดียวกับที่มีประเภทปัญหาด้านโปรฯ หรือเฉพาะคู่แข่ง ป้าย รายการปัญหา และตัวเลขจึงตรงกันเสมอ</li>
<li><b>ฐานการเทียบสองแบบ:</b> การ์ดห้าง-ช่องทางและตารางรายห้างเทียบมาลีกับ<b>คู่แข่งหลัก</b>ของห้าง-ช่องทางนั้น ส่วนสกอร์การ์ดเทียบกับ<b>ค่าเฉลี่ยของคู่แข่งทั้งหมด</b> ดัชนีราคาปกติ (ใช้ ราคาปกติ อย่างเดียว) กับดัชนีราคาเฉลี่ย (รวมโปรฯ) เป็นคนละตัววัด ห้าง-ช่องทางเดียวกันจึงอาจแสดงตัวเลขต่างกัน ทุกตัวเลขมีป้ายบอกฐานการเทียบ</li>
<li><b>ความซ้อนทับของโปรฯ</b> (เดิมคือ "J"): สัดส่วนวันที่ทั้งสองแบรนด์ลดราคาพร้อมกัน จากวันที่แบรนด์ใดแบรนด์หนึ่งลดราคา (ดัชนี Jaccard) แสดงเฉพาะเมื่อมีคู่แข่งที่จับคู่ได้และมีวันซ้อนทับ</li>
<li><b>ขอบเขตตัวกรอง:</b> ตัวกรองกลไกโปรฯ และดีลนักท่องเที่ยวมีผลกับแท็บปฏิทิน ราคาและดัชนี รูปแบบโปรโมชัน ข้อมูลผิดปกติ และข้อมูล ส่วนแท็บภาพรวม (ข้อสรุป สกอร์การ์ด ตาราง) ใช้ทุกกลไกและไม่รวมดีลนักท่องเที่ยวเสมอ</li>
<li><b>เวอร์ชันแคช:</b> ไฟล์โหลดพร้อมแท็กเวอร์ชัน (ตอนนี้คือ <code>?v={ver}</code>) เพื่อให้เบราว์เซอร์ดึงเวอร์ชันใหม่หลังอัปเดต</li></ul>`;
/* v7.5 */
Object.assign(window.I18N.en, { aDeeperNoM: '{c} cut {cd} on average; Malee made no price cuts.', 'pack_?': 'Size missing' });
Object.assign(window.I18N.th, { aDeeperNoM: '{c} ลดเฉลี่ย {cd} ขณะที่มาลีไม่ได้ลดราคาเลย', 'pack_?': 'ไม่ระบุขนาด' });
window.METHOD_HTML.en += `<h3>v7.5 rules (number check)</h3><ul>
{keepLi}
{ovLi}
{oolLi}
<li><b>Band in baht:</b> competitor median regular price per bottle × the band edge shown (baseline rounded to 1 decimal ± {h}) ÷ 100. The page and coco_{sz}_bands.csv use the same formula and the same rounding: half up to 0.1 point for the band and to the satang (฿0.01) for prices, after removing floating-point noise below 0.000001, so every figure matches exactly.</li>
<li><b>Gaps in pts</b> are the difference of the two rounded values shown next to them (e.g. 17.4% vs 7.2% = 10.2 pts).</li>
<li><b>Depth chart:</b> main-competitor windows are counted only in accounts where Malee is sold.</li></ul>`;
window.METHOD_HTML.th += `<h3>กฎใน v7.5 (ตรวจตัวเลข)</h3><ul>
{keepLi}
{ovLi}
{oolLi}
<li><b>กรอบในหน่วยบาท:</b> ค่ากลาง ราคาปกติ ต่อขวดของคู่แข่ง × ขอบกรอบที่แสดง (ค่ากลางปัดทศนิยม 1 ตำแหน่ง ± {h}) ÷ 100 หน้าเว็บและไฟล์ coco_{sz}_bands.csv ใช้สูตรเดียวกันและปัดเศษแบบเดียวกัน คือปัดครึ่งขึ้นเป็นทศนิยม 1 ตำแหน่งสำหรับกรอบ และเป็นสตางค์ (฿0.01) สำหรับราคา หลังตัดความคลาดเคลื่อนของการคำนวณทศนิยมที่ต่ำกว่า 0.000001 ตัวเลขจึงตรงกันทุกตัว</li>
<li><b>ส่วนต่างเป็นจุด</b> คำนวณจากค่าที่ปัดแล้วซึ่งแสดงอยู่ข้างกัน (เช่น 17.4% เทียบ 7.2% = 10.2 จุด)</li>
<li><b>กราฟความลึกส่วนลด:</b> นับรอบโปรฯ ของคู่แข่งหลักเฉพาะห้าง-ช่องทางที่มีมาลีขาย</li></ul>`;
/* v8.0: size switch (1000 ml / 350 ml) */
Object.assign(window.I18N.en, { title350: 'Malee Coco 350 ml – Promo Analysis', title330: 'Malee Coco 330 ml – Promo Analysis', fSize: 'Size', pack_x6: 'Pack of 6 (x6)', pack_x12: 'Pack of 12 (x12)', pack_x24: 'Pack of 24 (x24)', pack_x36: 'Pack of 36 (x36)',
  sizeNote350: '· 350 ml view: Malee 350 ml (Green + White, PET) vs the competitors in the Competitor match table. Different-size SKUs are compared per 100 ml (index = Malee per 100 ml ÷ competitor per 100 ml × 100) and labelled with their real shelf price and size. Like packs only.',
  sizeNote330: '· 330 ml view: Malee 330 ml (Green + White, aseptic) vs the competitors in the Competitor match table. The file is thin: 28 Actual rows in 5 channels, plus one 335 ml row at The Mall Super treated as a typo [Unverified]. Makro 330 ml is an x3 pack only and ends in January 2025. 7-Eleven Online has no overlapping like-pack competitor days. Treat findings as indicative. Different-size SKUs are compared per 100 ml; like packs only. Accounts with no Malee data are hidden.',
  exOther: 'Other flavours dropped', exOtherNote: 'Matcha, LIPOSOS and chocolate rows are not Green/White' });
Object.assign(window.I18N.th, { title350: 'มาลี โคโค่ 350 มล. – วิเคราะห์โปรโมชัน', title330: 'มาลี โคโค่ 330 มล. – วิเคราะห์โปรโมชัน', fSize: 'ขนาด', pack_x6: 'แพ็ก 6 ขวด (x6)', pack_x12: 'แพ็ก 12 ขวด (x12)', pack_x24: 'แพ็ก 24 ขวด (x24)', pack_x36: 'แพ็ก 36 ขวด (x36)',
  sizeNote350: '· มุมมอง 350 มล.: มาลี 350 มล. (เขียว + ขาว, PET) เทียบคู่แข่งตามตารางจับคู่สินค้า สินค้าคนละขนาดเทียบกันที่ราคาต่อ 100 มล. (ดัชนี = มาลีต่อ 100 มล. ÷ คู่แข่งต่อ 100 มล. × 100) และมีป้ายราคาจริงบนชั้นวางกับขนาด เทียบเฉพาะแพ็กที่จำนวนขวดเท่ากัน',
  sizeNote330: '· มุมมอง 330 มล.: มาลี 330 มล. (เขียว + ขาว, กล่องปลอดเชื้อ) เทียบคู่แข่งตามตารางจับคู่สินค้า ข้อมูลในไฟล์ค่อนข้างบาง: แถวที่เกิดขึ้นจริง 28 แถวใน 5 ช่องทาง บวกแถว 335 มล. ที่เดอะมอลล์ซึ่งถือว่าเป็นพิมพ์ผิด [Unverified] แม็คโครมีแค่แพ็ก 3 และสิ้นสุด ม.ค. 2025 เซเว่นออนไลน์ไม่มีวันที่แพ็กตรงกันกับคู่แข่ง โปรดถือว่าเป็นข้อมูลเบื้องต้น สินค้าคนละขนาดเทียบต่อ 100 มล. เทียบเฉพาะแพ็กที่จำนวนขวดเท่ากัน ช่องทางที่ไม่มีข้อมูลมาลีจะไม่แสดง',
  exOther: 'ตัดรสชาติอื่นออก', exOtherNote: 'แถวมัทฉะ LIPOSOS และช็อกโกแลต ไม่ใช่สูตรเขียว/ขาว' });
window.METHOD_350 = {
en: `<h3>350 ml view (v9.0)</h3><ul>
<li><b>Malee:</b> Coco 350 ml only (single, x6, x24; PET). "All" = Green + White (Namhom). Malee Coco Matcha is a different product and is dropped: rows labelled Matcha, rows with "Remark" in the flavour field, and unlabelled 2026 rows at the Matcha price (฿32–40 per bottle, e.g. ฿35 single, ฿199 x6) — this Matcha rule is still pending confirmation. LIPOSOS rows are also dropped. {otherSizes}</li>
<li><b>Competitors:</b> the Competitor match table is the single source. Exact-size 350 ml SKUs are confirmed by the analyst. Other PET SKUs (Nichi 250 ml, Magic Farm Fresh 200/230/240/250 ml, Pick &amp; Peel 300 and 230 ml, คูลคูลเฟรช 280 ml) are proposed pack-type matches, awaiting confirmation. Hydaily 350 ml is excluded (not Coco). A SKU that is not 350 ml keeps its size in the name and is a separate competitor. Chocolate-flavour rows are dropped. "Pick&amp;Peel" and "Pick &amp; Peel" are shown under one display name [Unverified].</li>
<li><b>Comparison unit:</b> every index, band and zone uses price per 100 ml (Malee per 100 ml ÷ competitor per 100 ml × 100). Like packs only (x1 with x1, x6 with x6, x24 with x24); otherwise the page shows "No matching pack". Different-size competitors are labelled with their real shelf price and the price per 100 ml, e.g. "UFC 500 ml (shelf ฿X; per 100 ml ฿Y)". The packshot header and the Data/Anomalies tables show the real shelf price. Series values are stored unrounded as a Malee-size equivalent (mathematically per 100 ml × 3.5) and rounded only for display, with the same half-up rule as v8.2 (snap float noise at 1e-6, then round half up).</li>
<li><b>Plausible regular price:</b> ฿5.5–11.5 per 100 ml, scaled to the SKU size and pack (pending confirmation). All other rules (Actual rows only, price cut = unit price below regular price, out-of-line regular price, duplicates, carry-forward with latest end / latest start / higher regular price, band = median regular-price index ± 5, best calendar match on price-cut days with fallback, zones, scorecard cut-offs, tags) are the same as for 1000 ml.</li>
<li>The two Tops rows without a size (2834, 2835, regular price ฿25) appear in the Anomalies tab of every size view; their size cannot be told from the file.</li>
<li>Counts and worked examples in the sections below are computed from the 350 ml data. The scorecard cut-offs were set on the 1000 ml accounts and are reused unchanged.</li></ul>`,
th: `<h3>มุมมอง 350 มล. (v9.0)</h3><ul>
<li><b>มาลี:</b> เฉพาะโคโค่ 350 มล. (ขวดเดี่ยว แพ็ก 6 แพ็ก 24; PET) "ทุกรสชาติ" = เขียว + ขาว (น้ำหอม) มาลีโคโค่มัทฉะเป็นสินค้าคนละตัวจึงตัดออก ได้แก่ แถวที่ระบุมัทฉะ แถวที่ช่องรสชาติเขียนว่า "Remark" และแถวปี 2026 ที่ไม่ได้ระบุรสแต่ราคาเท่ามัทฉะ (฿32–40 ต่อขวด เช่น ขวดเดี่ยว ฿35 แพ็ก 6 ฿199) — กฎมัทฉะนี้ยังรอการยืนยัน แถว LIPOSOS ก็ตัดออก {otherSizes}</li>
<li><b>คู่แข่ง:</b> ใช้ตารางจับคู่สินค้าเป็นแหล่งเดียว สินค้า 350 มล. ที่ขนาดตรงกันได้รับการยืนยันจากนักวิเคราะห์ สินค้า PET อื่น (Nichi 250 มล., Magic Farm Fresh 200/230/240/250 มล., Pick &amp; Peel 300 และ 230 มล., คูลคูลเฟรช 280 มล.) เป็นการจับคู่ตามประเภทบรรจุภัณฑ์ที่เสนอไว้ รอการยืนยัน Hydaily 350 มล. ตัดออก (ไม่ใช่โคโค่) สินค้าที่ไม่ใช่ 350 มล. จะมีขนาดต่อท้ายชื่อ และนับเป็นคู่แข่งแยก ตัดแถวรสช็อกโกแลตออก "Pick&amp;Peel" กับ "Pick &amp; Peel" แสดงภายใต้ชื่อเดียวกัน [Unverified]</li>
<li><b>หน่วยเทียบ:</b> ดัชนี กรอบ และโซนใช้ราคาต่อ 100 มล. (มาลีต่อ 100 มล. ÷ คู่แข่งต่อ 100 มล. × 100) เทียบเฉพาะแพ็กที่จำนวนขวดเท่ากัน มิฉะนั้นหน้าจะแสดงว่า "ไม่มีแพ็กที่เทียบกันได้" คู่แข่งคนละขนาดมีป้ายราคาจริงบนชั้นวางและราคาต่อ 100 มล. ส่วนหัวรูปสินค้าและตารางข้อมูล/ข้อมูลผิดปกติแสดงราคาป้ายจริง ค่ารายวันเก็บแบบไม่ปัดเศษในรูปเทียบเท่าขวดมาลี (เท่ากับราคาต่อ 100 มล. × 3.5) และปัดเฉพาะตอนแสดงผล ด้วยกฎเดิมของ v8.2 (ตัดเศษลอยตัวที่ 1e-6 แล้วปัดขึ้นเมื่อเป็นครึ่ง)</li>
<li><b>ราคาปกติ ที่สมเหตุสมผล:</b> ฿5.5–11.5 ต่อ 100 มล. ปรับตามขนาดและแพ็ก (รอการยืนยัน) กฎอื่นทั้งหมดเหมือนกับ 1000 มล.</li>
<li>แถว Tops ที่ไม่ระบุขนาด 2 แถว (2834, 2835, ราคาปกติ ฿25) แสดงในแท็บข้อมูลผิดปกติของทุกมุมมองขนาด เพราะบอกขนาดจากไฟล์ไม่ได้</li>
<li>จำนวนและตัวอย่างในหัวข้อด้านล่างคำนวณจากข้อมูล 350 มล. ส่วนเกณฑ์สกอร์การ์ดตั้งจากห้าง-ช่องทางของ 1000 มล. และใช้เหมือนเดิม</li></ul>`
};
window.METHOD_SIZE = {
  350: window.METHOD_350,
  330: {
    en: `<h3>330 ml view (v9.0)</h3><ul>
<li><b>Malee:</b> Coco 330 ml (single and x3; aseptic). "All" = Green + White (Namhom). The file is thin: 28 Actual rows in 5 channels (7-Eleven Online, Foodland Super, Lotus's Hyper, Makro Wholesale, The Mall Super). Makro is an x3 pack only and ends in January 2025. One Malee row at The Mall Super (23 Jul–12 Aug 2026) is recorded as 335 ml and is treated as a typo for 330 ml [Unverified]; it is flagged in Anomalies but kept in the 330 ml series. Matcha / LIPOSOS / chocolate rules are the same as the 350 ml view. {otherSizes}</li>
<li><b>Competitors:</b> the Competitor match table is the single source. Exact-size 330 ml SKUs (Coco Love, Chaba, Coco Dee, if) and the analyst rule that 310 ml (Chaba, Coco Love) competes with Malee 330 ml are confirmed. UFC 500 ml, UFC 250 ml (x3 only), Tipco 200 ml (x24 only) and Chajing x If 480 ml are proposed aseptic pack-type matches, awaiting confirmation, and are compared per 100 ml. Tipco 200 ml x24 has no like pack at Malee 330 ml.</li>
<li><b>Comparison unit:</b> the same per 100 ml index as the 350 ml view. Accounts with no Malee data for the selected pack are hidden rather than invented. Treat findings as indicative because the record is thin. 7-Eleven Online has no overlapping like-pack competitor days in the file.</li>
<li><b>Plausible regular price:</b> ฿5.5–11.5 per 100 ml, scaled to the SKU size and pack (pending confirmation). All other rules are the same as for 1000 ml. Scorecard cut-offs were set on the 1000 ml accounts and are reused unchanged.</li>
<li>Counts and worked examples in the sections below are computed from the 330 ml data.</li></ul>`,
    th: `<h3>มุมมอง 330 มล. (v9.0)</h3><ul>
<li><b>มาลี:</b> โคโค่ 330 มล. (ขวดเดี่ยวและแพ็ก 3; กล่องปลอดเชื้อ) "ทุกรสชาติ" = เขียว + ขาว (น้ำหอม) ข้อมูลในไฟล์ค่อนข้างบาง: แถวที่เกิดขึ้นจริง 28 แถวใน 5 ช่องทาง (เซเว่นออนไลน์, ฟู้ดแลนด์, โลตัสไฮเปอร์, แม็คโคร, เดอะมอลล์) แม็คโครมีแค่แพ็ก 3 และสิ้นสุด ม.ค. 2025 แถวมาลีที่เดอะมอลล์ 23 ก.ค.–12 ส.ค. 2026 บันทึกเป็น 335 มล. และถือว่าเป็นพิมพ์ผิดของ 330 มล. [Unverified] ติดธงในแท็บข้อมูลผิดปกติแต่ยังอยู่ในชุดข้อมูล 330 มล. กฎมัทฉะ / LIPOSOS / ช็อกโกแลตเหมือนมุมมอง 350 มล. {otherSizes}</li>
<li><b>คู่แข่ง:</b> ใช้ตารางจับคู่สินค้าเป็นแหล่งเดียว สินค้า 330 มล. ที่ขนาดตรงกัน (Coco Love, Chaba, Coco Dee, if) และกฎที่นักวิเคราะห์กำหนดว่า 310 มล. (Chaba, Coco Love) แข่งกับมาลี 330 มล. ได้รับการยืนยันแล้ว UFC 500 มล., UFC 250 มล. (มีแค่แพ็ก 3), Tipco 200 มล. (มีแค่แพ็ก 24) และ Chajing x If 480 มล. เป็นการจับคู่ตามบรรจุภัณฑ์ปลอดเชื้อที่เสนอไว้ รอการยืนยัน และเทียบต่อ 100 มล. Tipco 200 มล. แพ็ก 24 ไม่มีแพ็กที่เทียบกันได้กับมาลี 330 มล.</li>
<li><b>หน่วยเทียบ:</b> ดัชนีต่อ 100 มล. เหมือนมุมมอง 350 มล. ช่องทางที่ไม่มีข้อมูลมาลีในแพ็กที่เลือกจะไม่แสดง โปรดถือว่าเป็นข้อมูลเบื้องต้นเพราะข้อมูลบาง เซเว่นออนไลน์ไม่มีวันที่แพ็กตรงกันกับคู่แข่งในไฟล์</li>
<li><b>ราคาปกติ ที่สมเหตุสมผล:</b> ฿5.5–11.5 ต่อ 100 มล. ปรับตามขนาดและแพ็ก (รอการยืนยัน) กฎอื่นเหมือน 1000 มล. เกณฑ์สกอร์การ์ดตั้งจากห้าง-ช่องทางของ 1000 มล. และใช้เหมือนเดิม</li>
<li>จำนวนและตัวอย่างในหัวข้อด้านล่างคำนวณจากข้อมูล 330 มล.</li></ul>`
  }
};
window.METHOD_350_REPL = {
en: [['Scope: Product Group = Coco, size 1000 ml (single, x2, x3).', 'Scope: Product Group = Coco, size 350 ml (see the 350 ml section above).'], ['All coconut-water brands in the file at 1000 ml are competitors.', 'Competitors follow the Competitor match table (see above).'], ['(฿{lo}–{hi} per 1000 ml bottle, scaled for packs)', '(฿5.5–11.5 per 100 ml, scaled to the SKU size and pack)']],
th: [['ขอบเขต: กลุ่มสินค้าน้ำมะพร้าว ขนาด 1000 มล. (ขวดเดี่ยว แพ็ก 2 และแพ็ก 3)', 'ขอบเขต: กลุ่มสินค้าน้ำมะพร้าว ขนาด 350 มล. (ดูหัวข้อ 350 มล. ด้านบน)'], ['คู่แข่งคือน้ำมะพร้าวทุกแบรนด์ในไฟล์ขนาด 1000 มล.', 'คู่แข่งเป็นไปตามตารางจับคู่สินค้า (ดูด้านบน)'], ['(฿{lo}–{hi} ต่อขวด 1000 มล. ปรับตามแพ็ก)', '(฿5.5–11.5 ต่อ 100 มล. ปรับตามขนาดและแพ็ก)']]
};
window.METHOD_SIZE_REPL = {
  350: window.METHOD_350_REPL,
  330: {
    en: [['Scope: Product Group = Coco, size 1000 ml (single, x2, x3).', 'Scope: Product Group = Coco, size 330 ml (see the 330 ml section above).'], ['All coconut-water brands in the file at 1000 ml are competitors.', 'Competitors follow the Competitor match table (see above).'], ['(฿{lo}–{hi} per 1000 ml bottle, scaled for packs)', '(฿5.5–11.5 per 100 ml, scaled to the SKU size and pack)']],
    th: [['ขอบเขต: กลุ่มสินค้าน้ำมะพร้าว ขนาด 1000 มล. (ขวดเดี่ยว แพ็ก 2 และแพ็ก 3)', 'ขอบเขต: กลุ่มสินค้าน้ำมะพร้าว ขนาด 330 มล. (ดูหัวข้อ 330 มล. ด้านบน)'], ['คู่แข่งคือน้ำมะพร้าวทุกแบรนด์ในไฟล์ขนาด 1000 มล.', 'คู่แข่งเป็นไปตามตารางจับคู่สินค้า (ดูด้านบน)'], ['(฿{lo}–{hi} ต่อขวด 1000 มล. ปรับตามแพ็ก)', '(฿5.5–11.5 ต่อ 100 มล. ปรับตามขนาดและแพ็ก)']]
  }
};

/* v8.0: Thai for mechanic labels and anomaly reasons that only appear in the 350 ml data */
Object.assign(window.TH_DATA.mraw, {
  'Combo': 'คอมโบ (ซื้อคู่กับสินค้าอื่น)', 'Star Campaign': 'แคมเปญสะสมดาว', '4 For xx': 'ซื้อ 4 ชิ้นราคาพิเศษ', '5 For xx': 'ซื้อ 5 ชิ้นราคาพิเศษ', '6 For xx': 'ซื้อ 6 ชิ้นราคาพิเศษ',
  'Buy 4 get 1': 'ซื้อ 4 แถม 1', 'Buy 4 get 1 ( Tourist )': 'ซื้อ 4 แถม 1 (นักท่องเที่ยว)', 'Buy 10 get 1 ( Tourist )': 'ซื้อ 10 แถม 1 (นักท่องเที่ยว)', 'PWP': 'แลกซื้อ (PWP)'
});
window.TH_DATA.anom.push(
  [/^RSP (\d+(?:\.\d+)?) outside plausible band (\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/, 'ราคาปกติ $1 อยู่นอกช่วงที่สมเหตุสมผล $2–$3 บาท'],
  [/^Promo price missing or not a number$/, 'ไม่มีราคาโปรฯ หรือไม่ใช่ตัวเลข'],
  [/^Multi-buy price missing$/, 'ไม่มีราคาโปรฯ ซื้อหลายชิ้น'],
  [/^Impossible month \((\d+)\)$/, 'เดือนเป็นไปไม่ได้ ($1)']
);
window.TH_DATA.detail.unshift(
  [/Buy (\d+) get [Ss]tamp (\d+) THB/g, 'ซื้อ $1 ชิ้น รับแสตมป์มูลค่า $2 บาท'],
  [/Buy (\d+) get (\d+) star/g, 'ซื้อ $1 ชิ้น รับ $2 ดาว'],
  [/Buy (\d+) Discount (\d+) THB/g, 'ซื้อ $1 ชิ้น ลด $2 บาท'],
  [/Earn Point /g, 'สะสมแต้ม: '],
  [/^(\d+) ?for ?(\d+)$/i, '$1 ชิ้น $2 บาท']
);

/* v9.0: different-size competitor prices are labelled with shelf + per 100 ml; empty for 1000 ml and same-size SKUs */
Object.assign(window.I18N.en, { eqTag: '({ml} ml, shelf {s}; per 100 ml {p})', eqShort: '{ml} ml, different size' });
Object.assign(window.I18N.th, { eqTag: '({ml} มล., ราคาจริงบนชั้นวาง {s}; ต่อ 100 มล. {p})', eqShort: '{ml} มล. คนละขนาด' });
(function () {
  const R = {
    en: { patMech: ['฿{u}/bottle', '฿{u}/bottle{ue}'], qDepth: ['฿{u}/bottle', '฿{u}/bottle{ue}'], whyMech: ['฿{u}/bottle', '฿{u}/bottle{ue}'],
      whyListUp: ['฿{cb}', '฿{cb}{ce}'], whyListChg: ['฿{cb}', '฿{cb}{ce}'], whyList: ['฿{cb}', '฿{cb}{ce}'],
      actCompPromo: ['is at ฿{u}', 'is at ฿{u}{ue}'], actShallow: ['at ฿{u}', 'at ฿{u}{ue}'], actList: ['฿{cb}', '฿{cb}{ce}'], bandTip: ['฿{cr}', '฿{cr}{cre}'] },
    th: { patMech: ['฿{u}/ขวด', '฿{u}/ขวด{ue}'], qDepth: ['฿{u}/ขวด', '฿{u}/ขวด{ue}'], whyMech: ['฿{u}/ขวด', '฿{u}/ขวด{ue}'],
      whyListUp: ['฿{cb}', '฿{cb}{ce}'], whyListChg: ['฿{cb}', '฿{cb}{ce}'], whyList: ['฿{cb}', '฿{cb}{ce}'],
      actCompPromo: ['ขาย ฿{u}', 'ขาย ฿{u}{ue}'], actShallow: ['ที่ ฿{u}', 'ที่ ฿{u}{ue}'], actList: ['฿{cb}', '฿{cb}{ce}'], bandTip: ['฿{cr}', '฿{cr}{cre}'] }
  };
  for (const l of ['en', 'th']) for (const [k, [a, b]] of Object.entries(R[l])) {
    const s = window.I18N[l][k];
    if (typeof s !== 'string' || s.indexOf(a) < 0) { console.warn('v8.1 eq label: pattern missing', l, k); continue; }
    window.I18N[l][k] = s.split(a).join(b);
  }
})();

/* v9.0: competitor match tab + status badges */
Object.assign(window.I18N.en, {
  tabMatch: 'Competitor match', secMatch: 'Competitor match',
  secMatchSub: 'Which competitor SKU is shown under each Malee size.',
  matchPackNote: 'Pack types are provided by the analyst; Nielsen confirmation pending.',
  matchEditNote: 'To change a match, tell the analyst / Spy Bot; the dashboard is rebuilt. This page cannot save edits.',
  dlMatch: 'Download match table CSV',
  matchSizeHead: 'Malee {z} ({p})',
  matchExclHead: 'Excluded or not in the data',
  matchPendingHead: 'Rules still pending',
  matchEmpty: 'No competitor for now.',
  thMBrand: 'Competitor', thMSize: 'Size', thMPack: 'Pack type', thMBasis: 'Basis', thMSet: 'Set by',
  thMStatus: 'Status', thMRows: 'Actual rows', thMChans: 'Channels', thMDates: 'Date range',
  basisExact: 'Exact size', basisRule: 'Analyst rule', basisPack: 'Pack-type rule', basisTypo: 'Assumed typo',
  basisNone: 'No competitor', basisExcl: 'Excluded',
  stConfirmed: 'Confirmed', stExisting: 'Existing rule', stProposed: 'Proposed', stAssumed: 'Assumed [Unverified]',
  stNotInData: 'Not in the data', stExcluded: 'Excluded', stNoComp: 'No competitor for now',
  stUnmatched: 'Not matched yet', stPending: 'Pending'
});
Object.assign(window.I18N.th, {
  tabMatch: 'จับคู่คู่แข่ง', secMatch: 'จับคู่คู่แข่ง',
  secMatchSub: 'สินค้าคู่แข่งที่แสดงในแต่ละขนาดของมาลี',
  matchPackNote: 'ประเภทบรรจุภัณฑ์มาจากนักวิเคราะห์ ยังรอการยืนยันจาก Nielsen',
  matchEditNote: 'หากต้องการเปลี่ยนการจับคู่ บอกนักวิเคราะห์หรือ Spy Bot แล้วแดชบอร์ดจะถูกสร้างใหม่ หน้านี้ไม่สามารถบันทึกการแก้ไขได้',
  dlMatch: 'ดาวน์โหลดตารางจับคู่ (CSV)',
  matchSizeHead: 'มาลี {z} ({p})',
  matchExclHead: 'ตัดออกหรือไม่มีในข้อมูล',
  matchPendingHead: 'กฎที่ยังรอการยืนยัน',
  matchEmpty: 'ยังไม่มีคู่แข่งในตอนนี้',
  thMBrand: 'คู่แข่ง', thMSize: 'ขนาด', thMPack: 'ประเภทบรรจุภัณฑ์', thMBasis: 'เกณฑ์', thMSet: 'กำหนดโดย',
  thMStatus: 'สถานะ', thMRows: 'แถวที่เกิดขึ้นจริง', thMChans: 'ช่องทาง', thMDates: 'ช่วงวันที่',
  basisExact: 'ขนาดตรงกัน', basisRule: 'กฎที่นักวิเคราะห์กำหนด', basisPack: 'จับคู่ตามประเภทบรรจุภัณฑ์', basisTypo: 'ถือว่าเป็นพิมพ์ผิด',
  basisNone: 'ยังไม่มีคู่แข่ง', basisExcl: 'ตัดออก',
  stConfirmed: 'ยืนยันแล้ว', stExisting: 'กฎเดิม', stProposed: 'เสนอไว้', stAssumed: 'สมมติ [Unverified]',
  stNotInData: 'ไม่มีในข้อมูล', stExcluded: 'ตัดออก', stNoComp: 'ยังไม่มีคู่แข่งในตอนนี้',
  stUnmatched: 'ยังไม่ได้จับคู่', stPending: 'รอการยืนยัน'
});

/* v10.0: 4-tab management redesign */
Object.assign(window.I18N.en, {
  title: 'Malee Coco 1000 ml — Promo Analysis',
  title350: 'Malee Coco 350 ml — Promo Analysis',
  title330: 'Malee Coco 330 ml — Promo Analysis',
  extractNote: 'Extract {d}',
  tabOverview: 'Overview', tabLane: 'Account Deep-Dive', tabMech: 'Mechanics', tabData: 'Data',
  moreBtn: 'More ▾',
  secLanes: 'All accounts', vsMain: 'vs Main rival', vsAll: 'vs All rivals',
  lanesSub: '{from} – {to} · {n} account(s) · {vs} · sorted worst-first',
  thRival: 'Main rival', thPricier: '% Days Pricier', thAvgP: 'Avg Price (฿)', thIdx: 'Avg Index',
  viewLane: 'View →', allRivals: 'All rivals',
  kpiRed: 'Red accounts', kpiRedNote: 'Pricier than target on ≥50% of comparable days · {n} account(s) in view',
  kpiWatch: 'Watch accounts', kpiWatchNote: '{w} account(s) at 35–49% · {l} with a list-price premium',
  kpiGap: 'Promo depth gap', kpiGapNote: 'Malee median discount {m} vs main rivals {c}',
  stRed: 'Pricier ≥50% of days', stWatch: 'Often pricier (35–49%)', stList: 'List-price premium', stOk: 'Mostly within target',
  secPlaybook: 'Competitive Playbook', secMix3: 'Mechanic mix',
  secMix3Sub: 'Three groups across every brand in the selected filters. Hover or expand a row for the exact mechanic breakdown.',
  secTiming: 'Monthly Promo Timing (Jan–Dec)', secTimingSub: 'Share of priced days with a price cut, across all collected years.',
  playFoot: 'Based on promo calendar only — no sell-out volume.',
  methodDisc: 'ⓘ Method & limits',
  methodBrief: 'Target band is provisional: Malee’s usual regular-price gap vs each rival ± {h} pts, recomputed for {from} – {to}. Off-promo days use the last clean regular price. Days are not sales-weighted.',
  mainRivals: 'Main rivals', rivals: 'Rivals',
  gCut: 'Direct price cut', gCutMalee: 'Malee price cut', gMulti: 'Multi-buy', gNoCut: 'Gift / Non-price',
  g_cut: 'Direct price cut', g_multi: 'Multi-buy', g_nocut: 'Gift / Non-price',
  tagAdjust: 'ADJUST', tagCheck: 'CHECK', tagDefend: 'DEFEND', tagCovered: 'COVERED',
  callDepth: 'Malee median discount is {m}% vs main rivals {c}% ({g} pts shallower). Deepen Malee cuts where rivals already discount.',
  callDepthOk: 'Malee median discount {m}% vs main rivals {c}%. Depth is not the widest gap in this period.',
  callFreq: 'Rivals cut price on {c} of priced days vs Malee {m}. Match frequency on the accounts that stay pricier.',
  callFreqOk: 'Price-cut days: Malee {m} vs main rivals {c}.',
  callRed: '{n} account(s) are pricier than target on ≥50% of days: {lanes}.',
  callRedOk: 'No account is pricier than target on ≥50% of comparable days in this view.',
  callDefend: 'Rivals cut price more often than Malee in {m}. Cover those months on the red and watch accounts.',
  callCovered: 'Malee price-cut share is in line with rivals in {m}.',
  callMonthNone: 'No month shows a clear Malee vs rival price-cut gap in the collected years.',
  backLanes: '← All accounts', mainRival: 'Main rival',
  secDual: 'Promo calendar and price / index',
  unitIndex: 'Index', unitBottle: '฿ / bottle', unitP100: '฿ / 100ml',
  rsp: 'Regular price', periodAvg: 'Period avg', xOfY: '{x} of {y} comparable days',
  inBand: 'In-band target', problemWeek: 'Pricier than target',
  lblNoCut: 'Gift', lblMulti: 'Multi-buy',
  dWindows: 'Promo windows', dAnom: 'Anomalies', dMatch: 'Competitor match', dMethod: 'Methodology',
  bandProv: 'Target band', thStatus: 'Status', thIdx: 'Avg Index'
});
Object.assign(window.I18N.th, {
  title: 'มาลี โคโค่ 1000 มล. — วิเคราะห์โปรโมชัน',
  title350: 'มาลี โคโค่ 350 มล. — วิเคราะห์โปรโมชัน',
  title330: 'มาลี โคโค่ 330 มล. — วิเคราะห์โปรโมชัน',
  extractNote: 'ดึงข้อมูล {d}',
  tabOverview: 'ภาพรวม', tabLane: 'เจาะลึกรายบัญชี', tabMech: 'กลไกโปรโมชัน', tabData: 'ข้อมูล',
  moreBtn: 'เพิ่มเติม ▾',
  secLanes: 'ทุกห้าง-ช่องทาง', vsMain: 'เทียบคู่แข่งหลัก', vsAll: 'เทียบคู่แข่งทั้งหมด',
  lanesSub: '{from} – {to} · {n} ห้าง-ช่องทาง · {vs} · เรียงจากรายการที่ต้องดูแลก่อน',
  thRival: 'คู่แข่งหลัก', thPricier: '% วันที่แพงกว่า', thAvgP: 'ราคาเฉลี่ย (฿)', thIdx: 'ดัชนีเฉลี่ย',
  viewLane: 'ดู →', allRivals: 'คู่แข่งทั้งหมด',
  kpiRed: 'ห้าง-ช่องทางระดับแดง', kpiRedNote: 'แพงกว่าเป้าหมาย ≥50% ของวันที่เทียบได้ · {n} ห้าง-ช่องทางในมุมมองนี้',
  kpiWatch: 'ห้าง-ช่องทางที่ต้องเฝ้าดู', kpiWatchNote: '{w} แห่งที่ 35–49% · {l} แห่งที่ราคาป้ายสูงกว่า',
  kpiGap: 'ส่วนต่างความลึกส่วนลด', kpiGapNote: 'มัธยฐานส่วนลดมาลี {m} เทียบคู่แข่งหลัก {c}',
  stRed: 'แพงกว่าเป้า ≥50% ของวัน', stWatch: 'แพงกว่าเป้าบ่อย (35–49%)', stList: 'ราคาป้ายสูงกว่า', stOk: 'ส่วนใหญ่อยู่ในกรอบเป้าหมาย',
  secPlaybook: 'แผนการแข่งขัน', secMix3: 'สัดส่วนกลไกโปรฯ',
  secMix3Sub: 'สามกลุ่มกลไกของทุกแบรนด์ตามตัวกรองที่เลือก ชี้หรือขยายแถวเพื่อดูรายละเอียดกลไก',
  secTiming: 'จังหวะโปรโมชันรายเดือน (ม.ค.–ธ.ค.)', secTimingSub: 'สัดส่วนวันที่ลดราคา จากวันที่ทราบราคา รวมทุกปีที่มีข้อมูล',
  playFoot: 'อิงปฏิทินโปรโมชันเท่านั้น — ไม่มียอดขาย',
  methodDisc: 'ⓘ วิธีคำนวณและข้อจำกัด',
  methodBrief: 'กรอบเป้าหมายเป็นค่าชั่วคราว: ส่วนต่างราคาปกติที่มาลีมักมีเทียบคู่แข่งแต่ละราย ± {h} จุด คำนวณใหม่ตามช่วง {from} – {to} วันที่ไม่มีโปรฯ ใช้ ราคาปกติ ล่าสุดที่ถูกต้อง ไม่ได้ถ่วงน้ำหนักตามยอดขาย',
  mainRivals: 'คู่แข่งหลัก', rivals: 'คู่แข่ง',
  gCut: 'ลดราคาโดยตรง', gCutMalee: 'มาลีลดราคา', gMulti: 'ซื้อหลายชิ้น', gNoCut: 'ของแถม/ไม่ลดราคา',
  g_cut: 'ลดราคาโดยตรง', g_multi: 'ซื้อหลายชิ้น', g_nocut: 'ของแถม/ไม่ลดราคา',
  tagAdjust: 'ปรับ', tagCheck: 'ตรวจสอบ', tagDefend: 'ป้องกัน', tagCovered: 'ครอบคลุมแล้ว',
  callDepth: 'มัธยฐานส่วนลดของมาลี {m}% เทียบคู่แข่งหลัก {c}% (ตื้นกว่า {g} จุด) ควรเพิ่มความลึกส่วนลดในจุดที่คู่แข่งลดราคาอยู่แล้ว',
  callDepthOk: 'มัธยฐานส่วนลดมาลี {m}% เทียบคู่แข่งหลัก {c}% ความลึกส่วนลดไม่ใช่ช่องว่างที่กว้างที่สุดในช่วงนี้',
  callFreq: 'คู่แข่งลดราคา {c} ของวันที่ทราบราคา เทียบมาลี {m} ควรจัดความถี่ให้ใกล้เคียงในห้าง-ช่องทางที่ยังแพงกว่าเป้า',
  callFreqOk: 'วันที่ลดราคา: มาลี {m} เทียบคู่แข่งหลัก {c}',
  callRed: '{n} ห้าง-ช่องทางแพงกว่าเป้าหมาย ≥50% ของวัน: {lanes}',
  callRedOk: 'ไม่มีห้าง-ช่องทางใดที่แพงกว่าเป้าหมาย ≥50% ของวันที่เทียบได้ในมุมมองนี้',
  callDefend: 'คู่แข่งลดราคาบ่อยกว่ามาลีในเดือน {m} ควรครอบคลุมเดือนเหล่านี้ในห้าง-ช่องทางระดับแดงและที่ต้องเฝ้าดู',
  callCovered: 'สัดส่วนวันที่มาลีลดราคาใกล้เคียงคู่แข่งในเดือน {m}',
  callMonthNone: 'ไม่พบเดือนที่มาลีกับคู่แข่งมีส่วนต่างวันลดราคาชัดเจนในปีที่มีข้อมูล',
  backLanes: '← ทุกห้าง-ช่องทาง', mainRival: 'คู่แข่งหลัก',
  secDual: 'ปฏิทินโปรโมชัน และราคา / ดัชนี',
  unitIndex: 'ดัชนี', unitBottle: '฿ / ขวด', unitP100: '฿ / 100 มล.',
  rsp: 'ราคาปกติ', periodAvg: 'เฉลี่ยในช่วง', xOfY: '{x} จาก {y} วันที่เทียบได้',
  inBand: 'กรอบเป้าหมาย', problemWeek: 'แพงกว่าเป้าหมาย',
  lblNoCut: 'ของแถม', lblMulti: 'ซื้อหลายชิ้น',
  dWindows: 'รอบโปรโมชัน', dAnom: 'ข้อมูลผิดปกติ', dMatch: 'จับคู่คู่แข่ง', dMethod: 'วิธีคำนวณ',
  bandProv: 'กรอบเป้าหมาย', thStatus: 'สถานะ', thIdx: 'ดัชนีเฉลี่ย'
});

/* v10.1: v3 layout + Option B chrome */
Object.assign(window.I18N.en, {
  title: "Malee's Promotion Analysis",
  fGroup: 'Product Group', fFlavor: 'Flavor', fAccount: 'Account',
  allFlavors: 'All flavors', allAccounts: 'All accounts', groupCoco: 'Coco',
  clearBtn: 'Clear', searchLanes: 'Search accounts…',
  noteAcctReset: 'Account reset: {a} is not in this channel.',
  kpiRed: 'Red accounts · pricier than target on ≥50% of days',
  kpiWatch: 'Watch account · pricier on 35–49% of days',
  kpiGap: 'Promo depth gap · median discount vs regular price',
  kpiRedEach: 'Each vs its main rival ({rivals}).',
  kpiRedAll: 'Each vs all rivals',
  kpiRedComp: 'Each vs {c}',
  kpiWatchNote2: '{l} more account(s) read “within target” vs {vs} but carry a list-price premium vs the average rival.',
  kpiGapNote2: '{u} of {n} Malee price-cut windows are under 10% off. Main rivals ran {d} windows at 25%+ off; Malee ran {md}.',
  secLanesN: 'All {n} account(s) · worst first',
  lanesSub: '{from} – {to} · {pack} · {vs} · % of comparable days · click a row to open the account',
  lanesVsMain: 'each account vs its main rival',
  lanesVsAll: 'each account vs all rivals',
  packSingleSub: 'single bottle',
  zeroLanes: '{n} account(s) with no comparable days in this range: {lanes}.',
  statusRule: 'Status uses one rule per account: ≥50% of days pricier = red; 35–49% = amber; under 35% but Malee’s list price is 6–7% above the average rival = “List-price premium” (amber). Index = Malee ÷ main rival price per 100 ml × 100.',
  secPlaybook: 'Competitive playbook · depth & mechanics',
  secPlaybookSub: 'Promo windows in the selected period · Malee vs the main rival of each account',
  secMixShare: 'Share of promo windows by mechanic group',
  secTiming: 'Monthly promo timing · Jan–Dec',
  secTimingSub: '% of priced days with a price cut, all years in the file, selected accounts',
  playFoot: 'Based on the promo calendar only — no sell-out volume, so this shows competitive position, not sales lift or ROI.',
  heatFoot: 'Rivals = all competitor brands in the selected accounts, pooled by day. Calendar only — no sell-out volume.',
  callDepth2: 'Malee’s median cut is {m}% vs {c}% for main rivals; {u} of {n} Malee price-cut windows are under 10% off, and only {g} pts separate the medians.',
  callDepthMaleeOnly: 'Malee’s median cut is {m}%; no main-rival price cuts in this selection.',
  callDepthRivalOnly: 'Main rivals’ median cut is {c}%; no Malee price cuts in this selection.',
  callMech2: '{mn} of {mt} Malee windows ({mp}%) are no-price-cut promos (gift, premium, stamp, basket). Multi-buy is {mm}% of Malee windows vs {cm}% of main-rival windows; direct price cuts are {rp}% of main-rival windows.',
  lanePick: 'Account',
  gMember: 'Member price', g_member: 'Member price', lblMember: 'Member',
  ourKicker: 'MALEE', mainRivalKicker: 'MAIN RIVAL', ourTag: 'OUR', mainRivalShort: 'main rival',
  periodAvg12: 'Period avg', daysPricier: 'Days pricier than target',
  idxHint: 'Malee ÷ {b}, daily avg incl. promos',
  secDual: 'Promo calendar & price index · same date axis',
  secDualSub: 'Band ribbon marks Over, In, and Under · vertical shading highlights Over (coral) and Under (blue) stretches · hover any week for ฿, index and mechanic',
  bandStrip: 'Band', bandOver: 'Over', bandIn: 'In', bandUnder: 'Under',
  inBandShaded: 'In-band target {lo}–{hi} (shaded)',
  laneChartFoot: 'Other rivals shown: {others}. Bars labelled with discount depth vs regular price. Filled bar = price cut · dashed outline = gift / non-price promo · blank = no promo.',
  secMix3Sub: 'Four groups across every brand in the selected filters. Hover or expand a row for the exact mechanic breakdown.'
});
Object.assign(window.I18N.en, {
  kpiRed: 'Red accounts · ≥50% days pricier',
  kpiWatch: 'Watch account · 35–49% days pricier',
  kpiGap: 'Promo depth gap · median cut vs regular price',
  lanesWord: 'accounts', laneWord: 'account',
  kpiGapNote3: '{u} of {n} Malee cut(s) <10% off · rivals ran {d} cut(s) ≥25%',
  backLanesN: '← All {n} account(s)',
  worstOfN: 'worst of {n} account(s)',
  thBenchmark: 'Benchmark',
  thMech: 'Mechanic',
  noPriceCutFilter: 'No price-cut promos in this filter',
  noSearchMatch: 'No promo windows match this search.',
  csvExportNote: 'CSV downloads export the full unfiltered dataset for the selected size.',
  filtersToggle: 'Filters ▾',
  matchPackNoteLong: 'Pack types are provided by the analyst (1 Dec 2026), not from a public source. Nielsen confirmation pending.',
  packAseptic: 'aseptic',
  setByAnalyst: 'Analyst, 1 Dec 2026',
  setByExisting: 'Existing 1000 ml rule (unchanged from v8.2)',
  ourBrand: 'OUR BRAND',
  avgShort: 'Avg',
  avgPriceIndex: 'Avg price & index',
  inBandBaht: 'In-band target ({lo}–{hi}% of rival ฿)',
  noPromo: 'No promo',
  targetBand: 'Target band',
  priceCutDays: 'Price-cut days',
  provisional: 'provisional',
  xOfYDays: '{x} of {y} days',
  overBandPts: '+{n} pts over band',
  underBandPts: '−{n} pts under band',
  inBandPill: 'In band',
  maleeVsRival: 'Malee vs {r}',
  fMech: 'Mechanic:',
  noCmpSingle: 'No comparable days',
  switchPackX3: 'Switch to Pack of 3 (x3)',
  makroPackHint: 'Makro has data under Pack of 3 (x3)',
  chartScrollHint: 'Scroll horizontally to view full timeline →'
});
Object.assign(window.I18N.th, {
  title: 'วิเคราะห์โปรโมชันมาลี',
  fGroup: 'กลุ่มสินค้า', fFlavor: 'รสชาติ', fAccount: 'ห้าง/ร้านค้า',
  allFlavors: 'ทุกรสชาติ', allAccounts: 'ทุกห้าง/ร้านค้า', groupCoco: 'โคโค่',
  clearBtn: 'ล้าง', searchLanes: 'ค้นหาห้าง-ช่องทาง…',
  noteAcctReset: 'รีเซ็ตห้าง: ไม่พบ {a} ในช่องทางนี้',
  kpiRed: 'ห้าง-ช่องทางระดับแดง · แพงกว่าเป้าหมาย ≥50% ของวัน',
  kpiWatch: 'ห้าง-ช่องทางที่ต้องเฝ้าดู · แพงกว่าเป้า 35–49% ของวัน',
  kpiGap: 'ส่วนต่างความลึกส่วนลด · มัธยฐานส่วนลดเทียบราคาปกติ',
  kpiRedEach: 'แต่ละแห่งเทียบคู่แข่งหลัก ({rivals})',
  kpiRedAll: 'แต่ละแห่งเทียบคู่แข่งทั้งหมด',
  kpiRedComp: 'แต่ละแห่งเทียบ {c}',
  kpiWatchNote2: 'อีก {l} แห่งอยู่ในกรอบเมื่อเทียบ{vs} แต่ราคาป้ายสูงกว่าค่าเฉลี่ยคู่แข่ง',
  kpiGapNote2: '{u} จาก {n} รอบลดราคาของมาลีต่ำกว่า 10% คู่แข่งหลักมี {d} รอบที่ลด 25% ขึ้นไป มาลีมี {md} รอบ',
  secLanesN: 'ทุก {n} ห้าง-ช่องทาง · เรียงจากรายการที่ต้องดูแลก่อน',
  lanesSub: '{from} – {to} · {pack} · {vs} · % ของวันที่เทียบได้ · คลิกแถวเพื่อเปิดรายละเอียด',
  lanesVsMain: 'แต่ละแห่งเทียบคู่แข่งหลัก',
  lanesVsAll: 'แต่ละแห่งเทียบคู่แข่งทั้งหมด',
  packSingleSub: 'ขวดเดี่ยว',
  zeroLanes: '{n} ห้าง-ช่องทางที่ไม่มีวันที่เทียบได้ในช่วงนี้: {lanes}',
  statusRule: 'สถานะใช้เกณฑ์เดียวกันทุกแห่ง: แพงกว่าเป้า ≥50% ของวัน = แดง · 35–49% = ส้ม · ต่ำกว่า 35% แต่ราคาป้ายมาลีสูงกว่าค่าเฉลี่ยคู่แข่ง 6–7% = ราคาป้ายสูงกว่า (ส้ม) ดัชนี = ราคามาลี ÷ คู่แข่งหลัก ต่อ 100 มล. × 100',
  secPlaybook: 'แผนการแข่งขัน · ความลึกส่วนลดและกลไก',
  secPlaybookSub: 'รอบโปรฯ ในช่วงที่เลือก · มาลีเทียบคู่แข่งหลักของแต่ละห้าง-ช่องทาง',
  secMixShare: 'สัดส่วนรอบโปรฯ แยกตามกลุ่มกลไก',
  secTiming: 'จังหวะโปรโมชันรายเดือน · ม.ค.–ธ.ค.',
  secTimingSub: '% ของวันที่ลดราคา จากวันที่ทราบราคา รวมทุกปีในไฟล์ ตามห้าง-ช่องทางที่เลือก',
  playFoot: 'อิงปฏิทินโปรโมชันเท่านั้น — ไม่มียอดขาย จึงแสดงตำแหน่งการแข่งขัน ไม่ใช่ยอดขายหรือผลตอบแทน',
  heatFoot: 'คู่แข่ง = แบรนด์คู่แข่งทั้งหมดในห้าง-ช่องทางที่เลือก รวมตามวัน อิงปฏิทินเท่านั้น — ไม่มียอดขาย',
  callDepth2: 'มัธยฐานส่วนลดของมาลี {m}% เทียบคู่แข่งหลัก {c}% · {u} จาก {n} รอบลดราคาของมาลีต่ำกว่า 10% และมัธยฐานห่างกัน {g} จุด',
  callDepthMaleeOnly: 'มัธยฐานส่วนลดของมาลี {m}% · ไม่มีรอบลดราคาของคู่แข่งหลักในช่วงที่เลือก',
  callDepthRivalOnly: 'มัธยฐานส่วนลดของคู่แข่งหลัก {c}% · ไม่มีรอบลดราคาของมาลีในช่วงที่เลือก',
  callMech2: '{mn} จาก {mt} รอบของมาลี ({mp}%) เป็นโปรฯ ที่ไม่ลดราคา (ของแถม พรีเมียม แสตมป์ ส่วนลดท้ายบิล) ซื้อหลายชิ้นคิดเป็น {mm}% ของรอบมาลี เทียบ {cm}% ของคู่แข่งหลัก และการลดราคาโดยตรงคิดเป็น {rp}% ของรอบคู่แข่งหลัก',
  lanePick: 'ห้าง-ช่องทาง',
  gMember: 'ราคาสมาชิก', g_member: 'ราคาสมาชิก', lblMember: 'สมาชิก',
  ourKicker: 'มาลี', mainRivalKicker: 'คู่แข่งหลัก', ourTag: 'ของเรา', mainRivalShort: 'คู่แข่งหลัก',
  periodAvg12: 'เฉลี่ยในช่วง', daysPricier: 'วันที่แพงกว่าเป้าหมาย',
  idxHint: 'มาลี ÷ {b} เฉลี่ยรายวัน รวมโปรฯ',
  secDual: 'ปฏิทินโปรโมชันและดัชนีราคา · แกนวันที่เดียวกัน',
  secDualSub: 'แถบสถานะแสดงช่วงสูงกว่าเป้า ในกรอบ และต่ำกว่าเป้า · พื้นแนวตั้งเน้นช่วงสูงกว่าเป้า (ชมพู) และต่ำกว่าเป้า (ฟ้า) · ชี้ที่สัปดาห์เพื่อดูบาท ดัชนี และกลไก',
  bandStrip: 'แถบ', bandOver: 'สูงกว่า', bandIn: 'ในกรอบ', bandUnder: 'ต่ำกว่า',
  inBandShaded: 'กรอบเป้าหมาย {lo}–{hi} (แรเงา)',
  laneChartFoot: 'คู่แข่งอื่นที่แสดง: {others} แถบระบุความลึกส่วนลดเทียบ ราคาปกติ แถบทึบ = ลดราคา · เส้นประ = ของแถม/ไม่ลดราคา · ว่าง = ไม่มีโปรฯ',
  secMix3Sub: 'สี่กลุ่มกลไกของทุกแบรนด์ตามตัวกรองที่เลือก ชี้หรือขยายแถวเพื่อดูรายละเอียดกลไก'
});
Object.assign(window.I18N.th, {
  kpiRed: 'ห้าง-ช่องทางระดับแดง · แพงกว่าเป้า ≥50% ของวัน',
  kpiWatch: 'ห้าง-ช่องทางที่ต้องเฝ้าดู · แพงกว่าเป้า 35–49% ของวัน',
  kpiGap: 'ส่วนต่างความลึกส่วนลด · มัธยฐานส่วนลดเทียบราคาปกติ',
  lanesWord: 'ห้าง-ช่องทาง', laneWord: 'ห้าง-ช่องทาง',
  kpiGapNote3: '{u} จาก {n} รอบลดราคาของมาลีต่ำกว่า 10% · คู่แข่งมี {d} รอบที่ลด ≥25%',
  backLanesN: '← ทั้ง {n} ห้าง-ช่องทาง',
  worstOfN: 'รายการที่ต้องดูแลก่อนจาก {n} ห้าง-ช่องทาง',
  thBenchmark: 'คู่แข่งเทียบ',
  thMech: 'กลไกโปรฯ',
  noPriceCutFilter: 'ไม่มีโปรโมชันลดราคาในตัวกรองนี้',
  noSearchMatch: 'ไม่พบรอบโปรโมชันที่ตรงกับการค้นหานี้',
  csvExportNote: 'ไฟล์ CSV ส่งออกชุดข้อมูลทั้งหมดของขนาดที่เลือก โดยไม่ใช้ตัวกรองอื่น',
  filtersToggle: 'ตัวกรอง ▾',
  matchPackNoteLong: 'ประเภทบรรจุภัณฑ์มาจากนักวิเคราะห์ (1 ธ.ค. 2026) ไม่ได้มาจากแหล่งสาธารณะ ยังรอการยืนยันจาก Nielsen',
  packAseptic: 'กล่องปลอดเชื้อ',
  setByAnalyst: 'นักวิเคราะห์, 1 ธ.ค. 2026',
  setByExisting: 'กฎ 1000 มล. เดิม (ไม่เปลี่ยนจาก v8.2)',
  ourBrand: 'แบรนด์ของเรา',
  avgShort: 'เฉลี่ย',
  avgPriceIndex: 'ราคาเฉลี่ยและดัชนี',
  inBandBaht: 'กรอบเป้าหมาย ({lo}–{hi}% ของราคาคู่แข่ง ฿)',
  noPromo: 'ไม่มีโปรฯ',
  targetBand: 'กรอบเป้าหมาย',
  priceCutDays: 'วันที่ลดราคา',
  provisional: 'ชั่วคราว',
  xOfYDays: '{x} จาก {y} วัน',
  overBandPts: '+{n} จุด เหนือกรอบ',
  underBandPts: '−{n} จุด ใต้กรอบ',
  inBandPill: 'ในกรอบ',
  maleeVsRival: 'มาลี เทียบ {r}',
  fMech: 'กลไกโปรฯ:',
  noCmpSingle: 'ไม่มีวันที่เทียบได้',
  switchPackX3: 'สลับเป็นแพ็ก 3 ขวด (x3)',
  makroPackHint: 'แม็คโครมีข้อมูลในแพ็ก 3 ขวด (x3)',
  chartScrollHint: 'เลื่อนแนวนอนเพื่อดูไทม์ไลน์ทั้งหมด →'
});

/* v10.8: multi-account Lane Deep-Dive + Overview jump-back */
Object.assign(window.I18N.en, {
  laneJumpN: '{n} accounts (worst first):',
  backOverview: '← Back to Overview',
  vsRival: 'vs {r}'
});
Object.assign(window.I18N.th, {
  laneJumpN: '{n} บัญชี (เรียงจากน่าห่วงสุด):',
  backOverview: '← กลับไปหน้าภาพรวม',
  vsRival: 'เทียบ {r}'
});

/* v10.9: lane header, slim band ribbon, RIVAL pill */
Object.assign(window.I18N.en, {
  rivalTag: 'RIVAL'
});
Object.assign(window.I18N.th, {
  rivalTag: 'คู่แข่งหลัก'
});

/* v10.10: compact sticky filters */
Object.assign(window.I18N.en, {
  filtersCompact: 'Filters ▾',
  hideFilters: 'Hide filters ▴'
});
Object.assign(window.I18N.th, {
  filtersCompact: 'ตัวกรอง ▾',
  hideFilters: 'ซ่อนตัวกรอง ▴'
});

/* v11.0: pre-merge polish */
Object.assign(window.I18N.en, {
  vsMainRivalShort: 'main rival',
  vsAllRivalsShort: 'all rivals',
  kpiDisclaimer: 'Provisional targets inferred from promo history · accounts are equal-weighted (not weighted by sales volume).',
  moveTargetNote: 'Note: Switching 12M → 3M or vs Main rival → vs All rivals recalculates the target band and status counts for that window.',
  footData: 'Data tables & full {size} CSV exports →',
  dlWin: 'Download full {size} windows CSV',
  dlDaily: 'Download full {size} daily CSV',
  dlBands: 'Download full {size} bands CSV',
  dlZones: 'Download full {size} daily zones CSV',
  nextTitle: 'WHAT TO DO NEXT',
  nextFoot: 'Calendar-only read (no sell-out volume or margin) — pair with internal sales before changing promo spend.',
  nextAdjShallowWhat: 'Consider deepening cuts past 10% or shifting non-price promos into direct price cuts on red/watch accounts — or review regular price if deeper cuts aren\'t viable.',
  nextAdjShallowWhy: 'Malee\'s median cut is {m}% vs rivals\' {c}% ({g} pts shallower); {u}/{n} Malee cuts are <10% off',
  nextAdjShallowWhyNo: ', and {mp}% of Malee windows carry no price cut',
  nextAdjMixWhat: 'Test shifting part of non-price promos (gifts/stamps) into direct price cuts where rivals compete on shelf price.',
  nextAdjMixWhy: 'Median cut depth is close ({m}% vs {c}%), but {mn}/{mt} Malee windows ({mp}%) do not lower shelf price vs {rp}% direct cuts by rivals.',
  nextAdjHoldWhat: 'Hold current discount depth and focus changes on timing and mechanic mix rather than cutting deeper across the board.',
  nextAdjHoldWhy: 'Malee\'s median cut ({m}%) is {rel} main rivals ({c}%); rivals ran {d} cuts ≥25% vs Malee\'s {md}.',
  nextAdjHoldRelDeep: 'at or deeper than',
  nextAdjHoldRelClose: 'within 2 pts of',
  nextAdjRivalOnlyWhat: 'Evaluate whether to introduce price-cut promos here.',
  nextAdjRivalOnlyWhy: 'Main rivals\' median cut is {c}%; Malee has no price-cut windows in this selection.',
  nextAdjMaleeOnlyWhat: 'Check whether Malee can trim discount depth without losing shelf position.',
  nextAdjMaleeOnlyWhy: 'Malee\'s median cut is {m}%; rivals have no price-cut windows in this selection.',
  nextAdjEmptyWhat: 'Widen the date or retailer filter to compare promo depth.',
  nextAdjEmptyWhy: 'No Malee or rival price-cut windows are in this selection.',
  nextDefRedWhat: 'Plan defensive price-cut slots in {m} on red and watch accounts before the next promo calendar locks.',
  nextDefRedWhy: 'Across 2023–2026, rivals cut price ≥5 pts more often than Malee in these months.',
  nextDefOkWhat: 'Monitor rival activity in {m} and keep tactical promo budget ready if shelf gaps widen.',
  nextDefOkWhy: 'Across 2023–2026, rivals cut price ≥5 pts more often than Malee in these months.',
  nextDefNoneWhat: 'Maintain current monthly promo cadence — no clear seasonal coverage gap stands out.',
  nextDefNoneWhy: 'No month shows rivals cutting price ≥5 pts more often than Malee.',
  nextChkOneRedWhat: 'Open {account} to compare promo timing and regular price vs {rival} — needs immediate review.',
  nextChkOneRedWhy: '{account} was pricier than target on {p}% of comparable days vs {rival}.',
  nextChkOneWatchWhat: 'Review {account} vs {rival} before it crosses 50% pricier days.',
  nextChkOneWatchWhy: '{account} was pricier than target on {p}% of comparable days vs {rival}.',
  nextChkOneOkWhat: 'Hold current pricing on {account} vs {rival} and check internal sell-out before adding promo spend.',
  nextChkOneOkWhy: '{account} is not in Red or Watch vs {rival} in this window.',
  nextChkRedWhat: 'Audit {topRed} first — open each account to check whether the gap is higher regular price or missed promo weeks, then cross-check with internal sell-out.',
  nextChkRedWhy: '{red} of {n} comparable accounts were pricier than target on ≥50% of days',
  nextChkRedWhyWatch: ' (+{w} watch)',
  nextChkWatchWhat: 'Review {topWatch} early to keep them from slipping into Red, and verify against internal sell-out.',
  nextChkWatchWhy: '{w} of {n} comparable accounts are on watch (35–49% pricier days).',
  nextChkOkWhat: 'Hold current pricing posture across these {n} accounts and validate with internal sell-out before adding promo spend.',
  nextChkOkWhy: 'No comparable account is Red or Watch in this window.',
  nextChkEmptyWhat: 'Clear or broaden filters (pack size, retailer, or dates) to surface comparable accounts.',
  nextChkEmptyWhy: 'No comparable accounts are in the current filter.'
});
Object.assign(window.I18N.th, {
  vsMainRivalShort: 'คู่แข่งหลัก',
  vsAllRivalsShort: 'คู่แข่งทั้งหมด',
  kpiDisclaimer: 'เป้าหมายชั่วคราวอนุมานจากประวัติโปรโมชัน · ทุกบัญชีถ่วงน้ำหนักเท่ากัน (ไม่ได้ถ่วงตามยอดขาย)',
  moveTargetNote: 'หมายเหตุ: การสลับ 12 เดือน → 3 เดือน หรือเทียบคู่แข่งหลัก → เทียบคู่แข่งทั้งหมด จะคำนวณกรอบเป้าหมายและจำนวนสถานะใหม่ตามช่วงนั้น',
  footData: 'ตารางข้อมูลและไฟล์ CSV ชุดเต็ม ({size}) →',
  dlWin: 'ดาวน์โหลด CSV รอบโปรฯ ชุดเต็ม {size}',
  dlDaily: 'ดาวน์โหลด CSV รายวันชุดเต็ม {size}',
  dlBands: 'ดาวน์โหลด CSV กรอบดัชนีชุดเต็ม {size}',
  dlZones: 'ดาวน์โหลด CSV โซนรายวันชุดเต็ม {size}',
  nextTitle: 'สิ่งที่ควรทำต่อ',
  nextFoot: 'วิเคราะห์จากปฏิทินโปรโมชันเท่านั้น (ไม่มีข้อมูลยอดขายจริงหรือกำไร) — ควรพิจารณาร่วมกับยอดขายภายในก่อนปรับงบโปรฯ',
  nextAdjShallowWhat: 'พิจารณาเพิ่มส่วนลดให้เกิน 10% หรือปรับโปรฯ ไม่ลดราคาเป็นการลดราคาโดยตรง ในช่องทางระดับแดง/เฝ้าดู หรือทบทวนราคาปกติหากลดลึกกว่านี้ไม่ได้',
  nextAdjShallowWhy: 'มัธยฐานส่วนลดมาลีอยู่ที่ {m}% เทียบคู่แข่ง {c}% (ตื้นกว่า {g} จุด) โดย {u}/{n} รอบลดราคาต่ำกว่า 10%',
  nextAdjShallowWhyNo: ' และ {mp}% ของรอบโปรฯ เป็นแบบไม่ลดราคา',
  nextAdjMixWhat: 'ทดลองปรับสัดส่วนโปรฯ ไม่ลดราคา (ของแถม/แสตมป์) เป็นการลดราคาโดยตรง ในช่องทางที่คู่แข่งเน้นตัดราคาหน้าร้าน',
  nextAdjMixWhy: 'ความลึกส่วนลดใกล้เคียงกัน ({m}% เทียบ {c}%) แต่ {mn}/{mt} รอบของมาลี ({mp}%) ไม่ได้ลดราคาหน้าร้าน เทียบกับคู่แข่งที่ลดราคาโดยตรง {rp}%',
  nextAdjHoldWhat: 'คงระดับความลึกส่วนลดเดิม แล้วเน้นปรับจังหวะเดือนและรูปแบบโปรฯ แทนการลดราคาเพิ่มทั้งตลาด',
  nextAdjHoldWhy: 'มัธยฐานส่วนลดมาลี ({m}%) {rel}คู่แข่งหลัก ({c}%) ไม่เกิน 2 จุด โดยคู่แข่งลดลึก ≥25% จำนวน {d} รอบ เทียบมาลี {md} รอบ',
  nextAdjHoldRelDeep: 'ลึกเท่าหรือมากกว่า',
  nextAdjHoldRelClose: 'ห่างจาก',
  nextAdjRivalOnlyWhat: 'ประเมินว่าควรเริ่มโปรโมชันลดราคาในจุดนี้หรือไม่',
  nextAdjRivalOnlyWhy: 'มัธยฐานส่วนลดคู่แข่งหลักอยู่ที่ {c}% และมาลีไม่มีรอบลดราคาในช่วงที่เลือก',
  nextAdjMaleeOnlyWhat: 'ตรวจสอบว่ามาลีลดความลึกส่วนลดได้โดยไม่เสียตำแหน่งบนชั้นวางหรือไม่',
  nextAdjMaleeOnlyWhy: 'มัธยฐานส่วนลดมาลีอยู่ที่ {m}% และคู่แข่งไม่มีรอบลดราคาในช่วงที่เลือก',
  nextAdjEmptyWhat: 'ขยายช่วงวันที่หรือตัวกรองห้างเพื่อเทียบความลึกส่วนลด',
  nextAdjEmptyWhy: 'ไม่มีรอบลดราคาของมาลีหรือคู่แข่งในช่วงที่เลือก',
  nextDefRedWhat: 'วางแผนช่องลดราคาเชิงป้องกันในเดือน {m} สำหรับบัญชีระดับแดงและเฝ้าดู ก่อนปฏิทินโปรฯ รอบถัดไปถูกล็อก',
  nextDefRedWhy: 'จากข้อมูลปี 2023–2026 คู่แข่งลดราคาบ่อยกว่ามาลีตั้งแต่ 5 จุดขึ้นไปในเดือนดังกล่าว',
  nextDefOkWhat: 'ติดตามความเคลื่อนไหวของคู่แข่งในเดือน {m} และเตรียมงบโปรฯ เชิงกลยุทธ์ไว้ หากช่องว่างบนชั้นวางกว้างขึ้น',
  nextDefOkWhy: 'คู่แข่งลดราคาบ่อยกว่ามาลี ≥5 จุดในเดือน {m} แม้ในมุมมองนี้มาลียังอยู่ในกรอบเป้าหมาย',
  nextDefNoneWhat: 'คงจังหวะโปรโมชันรายเดือนปัจจุบัน — ไม่พบช่องว่างความครอบคลุมตามฤดูกาลที่ชัดเจน',
  nextDefNoneWhy: 'ไม่พบเดือนที่คู่แข่งลดราคาบ่อยกว่ามาลีอย่างน้อย 5 จุด',
  nextChkOneRedWhat: 'เปิด {account} เพื่อเทียบจังหวะโปรฯ และราคาปกติกับ {rival} — ต้องตรวจสอบทันที',
  nextChkOneRedWhy: '{account} แพงกว่าเป้าหมาย {p}% ของวันที่เทียบได้ เทียบ {rival}',
  nextChkOneWatchWhat: 'ทบทวน {account} เทียบ {rival} ก่อนจะข้ามเกณฑ์แพงกว่าเป้า 50% ของวัน',
  nextChkOneWatchWhy: '{account} แพงกว่าเป้าหมาย {p}% ของวันที่เทียบได้ เทียบ {rival}',
  nextChkOneOkWhat: 'คงราคาปัจจุบันของ {account} เทียบ {rival} และตรวจยอดขายภายในก่อนเพิ่มงบโปรฯ',
  nextChkOneOkWhy: '{account} ไม่อยู่ในระดับแดงหรือเฝ้าดูเมื่อเทียบ {rival} ในช่วงนี้',
  nextChkRedWhat: 'ตรวจ {topRed} ก่อน — เปิดแต่ละบัญชีเพื่อดูว่าช่องว่างมาจากราคาปกติที่สูงกว่าหรือสัปดาห์โปรฯ ที่พลาด แล้วเทียบกับยอดขายภายใน',
  nextChkRedWhy: '{red} จาก {n} บัญชีที่เทียบได้แพงกว่าเป้าหมาย ≥50% ของวัน',
  nextChkRedWhyWatch: ' (+{w} เฝ้าดู)',
  nextChkWatchWhat: 'ทบทวน {topWatch} แต่เนิ่น ๆ เพื่อไม่ให้ไหลลงระดับแดง และตรวจกับยอดขายภายใน',
  nextChkWatchWhy: '{w} จาก {n} บัญชีที่เทียบได้อยู่ในระดับเฝ้าดู (แพงกว่าเป้า 35–49% ของวัน)',
  nextChkOkWhat: 'คงท่าทีราคาปัจจุบันใน {n} บัญชีนี้ และยืนยันกับยอดขายภายในก่อนเพิ่มงบโปรฯ',
  nextChkOkWhy: 'ไม่มีบัญชีที่เทียบได้อยู่ในระดับแดงหรือเฝ้าดูในช่วงนี้',
  nextChkEmptyWhat: 'ล้างหรือขยายตัวกรอง (ขนาดแพ็ก ห้าง หรือวันที่) เพื่อให้พบบัญชีที่เทียบได้',
  nextChkEmptyWhy: 'ไม่มีบัญชีที่เทียบได้ในตัวกรองปัจจุบัน'
});

