# Verification record — release 0.2.1 (2026-12-25)

## Automated

- `npm test`: 181 pass, 0 fail (run 2026-12-25 on the generated repository).
- `check-new-demo.mjs` of the demo hub (starter naming citymeter-shell 0.7.8): every check passes (files, shell, discovery, languages, versions, identity, trend, trend-files, hygiene, campus, budget).
- Data: the page's default view holds every listing of the export (4,876); 3,240 of them pass the sheet's count rule. The sheet was read on 2026-12-25; the export's SHA-256 is `07a7a9c75d04820db86b3f904503b73246253898fa32cbcfd7614977681a61b8`.
- Brand marks: 138 of 139 brands; every file used has the SHA-256 the research register records for that brand id, and the bytes in the sprite have the SHA-256 the manifest records.
- Contact data: no published file carries a telephone number, an e-mail address or a LINE account, read percent-decoded too; 33 source links are withheld for that reason.

## Rendered locally

- 2026-12-25, headless Chromium with software WebGL, the files of this release served from a local web server beside what the sibling demos publish. The basemap's tile host is not reachable there, so the basemap itself (roads, water, context buildings) was empty.
- Five views: Thai, light, 1440 × 900 · English, dark, 1440 × 900 · Thai, light, 393 × 740 · English, dark, 393 × 740 · Bangkok in Thai, light, 1440 × 900.
- In all five: no error in the console, no failed request of the page's own, no sideways scroll, no clipped text, no text under 12 px, no English string missing (`window.__citymeterI18n.missing` empty), no map label that reads 0.
- What the first view said: “4,876 รายการในทะเบียนวิจัย · 3,240 ผ่านเกณฑ์นับของชีต · 1,636 รอตรวจหรือไม่นับ · รายการซ้ำและส่วนย่อย 342 รายการแสดงไว้ แต่ไม่รวมในยอดพื้นที่” · “51% ของแบรนด์อยู่ใน 3 ย่านนี้ ราชประสงค์–ชิดลม · สยาม · ห้าแยกลาดพร้าว–พหลโยธิน 71 จาก 139 แบรนด์ · 240 จาก 4,534 รายการ”; in English: “4,876 listings in the research register · 3,240 pass the sheet’s count rule · 1,636 wait for a check or are not counted · 342 duplicate listings and parts of a listed place are shown and left out of the area totals”. The legend read “ย่าน · จำนวนแบรนด์”; Bangkok: “1,787 รายการในทะเบียนวิจัย · 1,193 ผ่านเกณฑ์นับของชีต · 594 รอตรวจหรือไม่นับ · รายการซ้ำและส่วนย่อย 141 รายการแสดงไว้ แต่ไม่รวมในยอดพื้นที่”.
- A listing in a mall (Watsons, Megabangna) in Thai on a light desktop and in English at 393 px, with stand-in building tiles: every building of the mall's checked site is drawn (89); the listing stands on the mall's reference point and the panel says so; its mark stands beside its pin.
- A listing in a mall (Watsons, CentralwOrld) in Thai on a light desktop and in English at 393 px, with stand-in building tiles: every building of the mall's checked site is drawn (7); the listing stands on the mall's reference point and the panel says so; its mark stands beside its pin.
- The whole country and one province (CMI) in Thai on a light desktop and in English at 393 px: no error, no sideways scroll, no clipped text, no label that reads 0.

## Live

- Release 0.1.0 was published on 24 December 2026; the files GitHub Pages served were compared byte for byte with the repository: 107 of 107 the same.
- Release 0.2.0 was published on 25 December 2026; the files GitHub Pages served were compared byte for byte with the repository: all the same.
- The live check of release 0.2.1 is written here after it is published.

## Not checked

- Whether each listing is an open shop today (no field visit).
- Whether each brand's mark is its current one (the research register's file is taken as it is).
- Browsers other than Chromium.
- A mall's campus with the real building tiles: the tile host is not reachable where this release was built, so it was drawn with stand-in buildings (Beauty Stores and Car Service for release 0.2.1); the real ones are to be looked at on the published page.
- The English names of brands and shops (they stay as their sources write them).
