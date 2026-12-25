/**
 * CityMETER · Beauty Stores — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "beautyStores",
  nameEn: "Beauty Stores",
  nameTh: "ร้านเครื่องสำอางและความงาม",
  nounTh: "ร้านความงาม",
  nounEn: "beauty stores",
  footName: "Beauty Stores Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/beautystores',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-beautystores-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  drugstore: "ร้านสุขภาพและความงาม",
  multibrand: "ร้านความงามหลายแบรนด์",
  thai: "แบรนด์ความงามไทย",
  prestige: "แบรนด์พรีเมียม",
  other: "แบรนด์สกินแคร์ บอดี้แคร์ และน้ำหอมอื่น",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  drugstore: "สุขภาพและความงาม",
  multibrand: "หลายแบรนด์",
  thai: "แบรนด์ไทย",
  prestige: "พรีเมียม",
  other: "แบรนด์อื่น",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population-age-15-59", "th": "คนอายุ 15–59 ปีในทะเบียน", "en": "People aged 15–59 in the register", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "unitTh": "คน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
