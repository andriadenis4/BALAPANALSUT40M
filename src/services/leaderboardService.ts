import Papa from 'papaparse';

export interface RacerItem {
  name: string;
  value: number;
}

export interface SmtTickerItem {
  name: string;
  sales: number;
  percent: number;
  fulfillStatus: 'FULFILL' | 'BELUM FULFILL';
}

export interface SmtSheetBundle {
  top4: RacerItem[];
  tickerItems: SmtTickerItem[];
}

export interface PolisZoneItem {
  name: string;
  percent: number;
}

export interface TodayMetricItem {
  label: string;
  value: number;
  percent: number;
}

export interface ZoneRaceItem {
  name: string;
  todayPercent: number;
  mtdPercent: number;
}

export interface MtdStoreMetrics {
  stdTodayPercent: number;
  mtdPercent: number;
  diffPercent: number;
  diffValue: number;
  goesTo100Value: number;
  mtdActualValue: number;
  target40MValue: number;
}

export interface StoreDashboardData {
  psTop3: RacerItem[];
  todayMetrics: TodayMetricItem[];
  zones: ZoneRaceItem[];
  mtdStore: MtdStoreMetrics;
}

export type RaceMode = 'smt' | 'ps';
export type RiderGender = 'female' | 'male' | 'team';

const SMT_SHEET_ID = '1jVxJJ7fUdLFeS2HMD-ZsJ5YSHAmHBm1TEGZaHiJb-G8';
const SMT_SHEET_NAME = 'All';

const PS_SHEET_ID = '1wkB6wKE-PrMVC5DiVqcmCNJ-h_PiQJcNbmz-cg0rfWo';
const PS_SHEET_NAME = 'AD (JPG)';
const PS_GID = '194619427';

const POLIS_SHEET_ID = '1orzhkvv2mB5Q6YNFXzMimuz1NBwaXS3ZXfRq5P5mHoU';
const POLIS_SHEET_NAME = 'FURNIPRO';
const POLIS_GID = '465305506';

export const TARGET_40M = 40_000_000_000;
export const AUTO_REFRESH_SEC = 60;

const SMT_URL = `https://docs.google.com/spreadsheets/d/${SMT_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(SMT_SHEET_NAME)}&headers=0`;

const AD_JPG_EXPORT_URL = `https://docs.google.com/spreadsheets/d/${PS_SHEET_ID}/export?format=csv&gid=${PS_GID}`;

const gvizAdUrl = (range: string) =>
  `https://docs.google.com/spreadsheets/d/${PS_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(PS_SHEET_NAME)}&range=${encodeURIComponent(range)}&headers=0`;

const POLIS_GVIZ_URL = `https://docs.google.com/spreadsheets/d/${POLIS_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(POLIS_SHEET_NAME)}&headers=0`;
const POLIS_EXPORT_URL = `https://docs.google.com/spreadsheets/d/${POLIS_SHEET_ID}/export?format=csv&gid=${POLIS_GID}`;

export const MOCK_SMT: RacerItem[] = [
  { name: 'PUTRI AYU NAIBAHO', value: 268441623 },
  { name: 'RAHMAT ADITYA', value: 214101618 },
  { name: 'ABDURAHMAN WAHID', value: 206453171 },
  { name: 'TIFANI HERAWATI', value: 199580629 },
];

export const MOCK_SMT_TICKER: SmtTickerItem[] = [
  { name: 'PUTRI AYU NAIBAHO', sales: 268441623, percent: 105.3, fulfillStatus: 'BELUM FULFILL' },
  { name: 'ABDURAHMAN WAHID', sales: 206453171, percent: 87.9, fulfillStatus: 'BELUM FULFILL' },
  { name: 'RAHMAT ADITYA', sales: 214101618, percent: 84.0, fulfillStatus: 'BELUM FULFILL' },
  { name: 'TIFANI HERAWATI', sales: 199580629, percent: 78.3, fulfillStatus: 'BELUM FULFILL' },
];

export const MOCK_POLIS_ZONES: PolisZoneItem[] = [
  { name: 'LIVING ZONE', percent: 24.3 },
  { name: 'DINING ZONE', percent: 14.1 },
  { name: 'COMMERCIAL ZONE', percent: 13.8 },
  { name: 'SLEEPING ZONE', percent: 9.4 },
];

export const MOCK_STORE_DASHBOARD: StoreDashboardData = {
  psTop3: [
    { name: 'Kitchen', value: 32.96 },
    { name: 'Home Organizer', value: 29.72 },
    { name: 'KELS - Small Domestic Appliances', value: 29.14 },
  ],
  todayMetrics: [
    { label: 'Sales Today', value: 25734054, percent: 0.07 },
    { label: 'Furnipro Today', value: 0, percent: 0 },
    { label: 'Comser Today', value: 1098198, percent: 0.84 },
  ],
  zones: [
    { name: 'Dining Zone', todayPercent: 0.04, mtdPercent: 17.28 },
    { name: 'Sleeping Zone', todayPercent: 0.05, mtdPercent: 16.99 },
    { name: 'Commercial Zone', todayPercent: 0.02, mtdPercent: 16.97 },
    { name: 'Living Zone', todayPercent: 0.13, mtdPercent: 16.76 },
  ],
  mtdStore: {
    stdTodayPercent: 26,
    mtdPercent: 16.75,
    diffPercent: -9.25,
    diffValue: -3355186929,
    goesTo100Value: -30211118929,
    mtdActualValue: 6080681071,
    target40MValue: TARGET_40M,
  },
};

function colLetterToIndex(col: string): number {
  let index = 0;
  const clean = col.toUpperCase().trim();
  for (let i = 0; i < clean.length; i++) {
    index = index * 26 + (clean.charCodeAt(i) - 64);
  }
  return index - 1;
}

const COL_C_IDX = colLetterToIndex('C'); // 2
const COL_BQ_IDX = colLetterToIndex('BQ'); // 68
const COL_BR_IDX = colLetterToIndex('BR'); // 69
const COL_BU_IDX = colLetterToIndex('BU'); // 72

export function parseCurrencyIDR(raw: unknown): number {
  if (raw === null || raw === undefined) return NaN;
  let s = String(raw).trim();
  if (!s || /^[-–—]+$/.test(s) || /#/.test(s)) return NaN;

  let isNegative = false;
  if (/^\(.*\)$/.test(s)) {
    isNegative = true;
    s = s.slice(1, -1).trim();
  }

  s = s.replace(/rp\.?/gi, '').replace(/\s+/g, '');
  if (s.startsWith('-')) {
    isNegative = true;
    s = s.slice(1);
  } else if (s.startsWith('+')) {
    s = s.slice(1);
  }

  if (!s || !/^[\d.,]+$/.test(s)) return NaN;

  const dotCount = (s.match(/\./g) || []).length;
  const commaCount = (s.match(/,/g) || []).length;

  if (dotCount > 0 && commaCount > 0) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (dotCount > 1) {
    s = s.replace(/\./g, '');
  } else if (commaCount > 1) {
    s = s.replace(/,/g, '');
  } else if (dotCount === 1) {
    const parts = s.split('.');
    if (parts[1].length === 3) s = s.replace('.', '');
  } else if (commaCount === 1) {
    const parts = s.split(',');
    if (parts[1].length === 3) s = s.replace(',', '');
    else s = s.replace(',', '.');
  }

  const num = parseFloat(s);
  if (!Number.isFinite(num)) return NaN;
  return isNegative ? -num : num;
}

export function parsePercent(raw: unknown): number {
  if (raw === null || raw === undefined) return NaN;
  let s = String(raw).trim();
  if (!s || /^[-–—]+$/.test(s) || /#/.test(s)) return NaN;

  let isNegative = false;
  if (/^\(.*\)$/.test(s)) {
    isNegative = true;
    s = s.slice(1, -1).trim();
  }

  s = s.replace(/%/g, '').replace(/\s+/g, '');
  if (s.startsWith('-')) {
    isNegative = true;
    s = s.slice(1);
  } else if (s.startsWith('+')) {
    s = s.slice(1);
  }

  if (!s || !/^[\d.,]+$/.test(s)) return NaN;

  if (s.includes(',') && !s.includes('.')) {
    s = s.replace(',', '.');
  } else if (s.includes(',') && s.includes('.')) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  }

  const num = parseFloat(s);
  if (!Number.isFinite(num)) return NaN;
  return isNegative ? -num : num;
}

export function formatIDR(num: number): string {
  const absFormatted = Math.round(Math.abs(num)).toLocaleString('id-ID');
  return num < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
}

export function formatTickerNumber(num: number): string {
  return Math.round(num).toLocaleString('en-US');
}

export function formatCompactIDR(num: number): string {
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 1_000_000_000) {
    return `${sign}Rp ${(abs / 1_000_000_000).toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} M`;
  }
  if (abs >= 1_000_000) {
    return `${sign}Rp ${(abs / 1_000_000).toLocaleString('id-ID', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })} Jt`;
  }
  return formatIDR(num);
}

export function formatPercent(num: number, decimals = 2, showPlus = false): string {
  const sign = showPlus && num > 0 ? '+' : '';
  return (
    sign +
    num.toLocaleString('id-ID', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) +
    '%'
  );
}

function isIgnoredLabel(name: string): boolean {
  if (!name) return true;
  const clean = name.trim();
  if (!clean || /^\d+$/.test(clean)) return true;
  return (
    /^(no|nama|name|smt|sales|ps|dept\.?|departemen|department|divisi|total|grand\s*total|sub\s*total|jumlah|target|pencapaian|mtd|mtd\s*%|ach|achievement|rekap|store|all|summary|all\s*kells?|living\s*zone|dining\s*zone|sleeping\s*zone|commercial\s*zone|achievement\s*dept|zona)$/i.test(
      clean
    ) || /\b(grand\s*total|total\s*all|total\s*sales)\b/i.test(clean)
  );
}

const FEMALE_NAMES = new Set([
  'putri', 'ayu', 'siti', 'dewi', 'nur', 'nurul', 'indah', 'nanda', 'rina', 'sari',
  'fitri', 'fitria', 'fitriani', 'wulan', 'wulandari', 'dian', 'ratna', 'maya',
  'citra', 'intan', 'lestari', 'anggun', 'amel', 'amelia', 'nadia', 'nabila',
  'zahra', 'tiara', 'tika', 'tari', 'mega', 'kartika', 'yuni', 'yuli', 'yulia',
  'ani', 'ina', 'eni', 'rini', 'susi', 'rani', 'linda', 'nova', 'novi', 'novita',
  'vera', 'vivi', 'desy', 'desi', 'devi', 'ria', 'lia', 'mia', 'nia', 'dina',
  'gina', 'tina', 'vina', 'wina', 'rika', 'ika', 'widya', 'bunga', 'melati',
  'mawar', 'suci', 'rahma', 'rahmawati', 'wati', 'yanti', 'ningsih', 'astuti',
  'purnama', 'puspita', 'handayani', 'permata', 'sekar', 'laras', 'annisa', 'nisa',
  'aisyah', 'fatimah', 'khadijah', 'salma', 'shinta', 'sinta', 'bella', 'clara',
  'jessica', 'monica', 'stephanie', 'grace', 'angel', 'michelle', 'rachel', 'natalia',
  'maria', 'christina', 'elizabeth', 'sylvia', 'irene', 'debby', 'cindy', 'windy',
  'selvi', 'silvi', 'lisa', 'mona', 'nina', 'hana', 'fanny', 'fani', 'riska',
  'rizka', 'alya', 'aurel', 'keisha', 'syifa', 'farah', 'dinda', 'cinta', 'tasya',
  'mutia', 'puput', 'pipit', 'octa', 'oktaviani', 'febrianti', 'damayanti', 'indri',
  'indriani', 'pratiwi', 'anggraini', 'safitri', 'kurniawati', 'setiawati', 'susanti',
  'elvira', 'rosita', 'erika', 'helena', 'veronica', 'melissa', 'karin', 'karina',
  'adinda', 'khairunnisa', 'ulfah', 'hidayah', 'amanda', 'nadine', 'vanessa', 'valerie',
  'regina', 'agnes', 'yohana', 'ester', 'ruth', 'naomi', 'martha', 'lidya', 'olivia',
  'sophia', 'chika', 'cika', 'yola', 'yolanda', 'felicia', 'patricia', 'priska',
  'marsya', 'marsha', 'keyla', 'kayla', 'hanifah', 'afifah', 'maulida', 'milda',
  'elsa', 'elza', 'delia', 'adel', 'adela', 'nita', 'mita', 'rita', 'vita', 'julia',
  'novia', 'siska', 'friska', 'priscilla', 'deborah', 'kristina', 'marni', 'sumarni',
  'sri', 'endang', 'tutik', 'tuti', 'yati', 'hesti', 'esti', 'astri', 'asri', 'retno',
  'utami', 'utari', 'ningrum', 'kusuma', 'tifani', 'tiffany', 'rissa', 'wilfrida',
  'retiana', 'fatma',
]);

const MALE_NAMES = new Set([
  'putra', 'ahmad', 'muhammad', 'mohammad', 'moh', 'muh', 'rizky', 'rizki', 'dimas',
  'budi', 'andi', 'andy', 'agus', 'bagus', 'bagas', 'bima', 'bayu', 'fajar', 'ilham',
  'irfan', 'ivan', 'kevin', 'daniel', 'david', 'michael', 'steven', 'stefanus',
  'johannes', 'yohanes', 'hendrik', 'hendra', 'heri', 'heru', 'hery', 'eko', 'joko',
  'santoso', 'pratama', 'wijaya', 'saputra', 'nugroho', 'hidayat', 'rahman', 'hakim',
  'fauzi', 'fauzan', 'farhan', 'aditya', 'adit', 'angga', 'aldo', 'alvin', 'andre',
  'andreas', 'anton', 'antonio', 'arif', 'arief', 'arya', 'asep', 'aziz', 'bambang',
  'beni', 'benny', 'bintang', 'bram', 'candra', 'chandra', 'danny', 'dani', 'danu',
  'dedi', 'dedy', 'deni', 'denny', 'dika', 'dikky', 'doni', 'donny', 'eddy', 'edi',
  'edo', 'edwin', 'erik', 'erick', 'erwin', 'fahmi', 'faisal', 'farid', 'ferdi',
  'ferdy', 'ferry', 'fikri', 'firmansyah', 'galih', 'galang', 'gilang', 'gunawan',
  'hadi', 'hafiz', 'haikal', 'hamzah', 'hanif', 'hari', 'hary', 'haris', 'hasan',
  'hengky', 'henry', 'herman', 'husni', 'ibnu', 'ikhsan', 'imam', 'indra', 'iqbal',
  'irwan', 'ismail', 'jamal', 'jason', 'jeffry', 'jery', 'jerry', 'johan', 'jonathan',
  'joshua', 'junaidi', 'kemal', 'krisna', 'kurniawan', 'leo', 'leonard', 'lukman',
  'luthfi', 'mahendra', 'malik', 'marcel', 'mario', 'martin', 'maulana', 'miko',
  'nabil', 'nando', 'naufal', 'nico', 'niko', 'novan', 'oki', 'okky', 'oscar',
  'panji', 'pandu', 'pasha', 'peter', 'prabowo', 'pranata', 'raka', 'rama', 'ramadhan',
  'randi', 'randy', 'rangga', 'ray', 'rayhan', 'reza', 'riki', 'riko', 'rio', 'riswan',
  'rivaldi', 'riyadi', 'rizal', 'robby', 'robert', 'rohmad', 'rohmat', 'ronald',
  'roni', 'ronny', 'ryan', 'rian', 'salman', 'samuel', 'sandi', 'sandy', 'satria',
  'setiawan', 'sigit', 'slamet', 'sofyan', 'sony', 'sugeng', 'suhendra', 'sulaiman',
  'surya', 'sutrisno', 'syahrul', 'syarif', 'taufik', 'teguh', 'teddy', 'thomas',
  'timothy', 'tito', 'tomi', 'tommy', 'toni', 'tony', 'umar', 'wahyu', 'wawan',
  'willy', 'wilson', 'wisnu', 'yanto', 'yoga', 'yogi', 'yohan', 'yuda', 'yudha',
  'yudi', 'yusuf', 'zainal', 'zaki', 'zulfikar', 'abdurahman', 'wahid', 'fathan',
  'ronaldo',
]);

export function detectGender(fullName: string): 'female' | 'male' {
  const tokens = String(fullName || '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let femaleScore = 0;
  let maleScore = 0;

  for (const t of tokens) {
    if (FEMALE_NAMES.has(t)) femaleScore += 3;
    if (MALE_NAMES.has(t)) maleScore += 3;

    if (/(wati|ningsih|astuti|yanti|sari|putri)$/.test(t)) femaleScore += 2;
    if (/(putra|saputra|pratama|wan|man|anto|ono|into)$/.test(t)) maleScore += 2;
  }

  if (femaleScore > maleScore) return 'female';
  if (maleScore > femaleScore) return 'male';

  const first = tokens[0] || '';
  if (first.endsWith('a') || first.endsWith('i')) return 'female';
  return 'male';
}

async function fetchCSV(url: string): Promise<string[][]> {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const csvText = await res.text();
  if (!csvText || csvText.trim().startsWith('<!DOCTYPE')) {
    throw new Error('Sheet tidak publik / respons bukan CSV');
  }

  return new Promise<string[][]>((resolve, reject) => {
    Papa.parse<string[]>(csvText, {
      skipEmptyLines: false,
      complete: (results) => resolve(results.data),
      error: (err: Error) => reject(err),
    });
  });
}

function parseFulfillStatus(raw: unknown): 'FULFILL' | 'BELUM FULFILL' {
  const text = String(raw || '').trim().toUpperCase();
  // IMPORTANT: Check "TIDAK DAPAT INSENTIF" first because it contains "DAPAT INSENTIF"
  if (text.includes('TIDAK DAPAT INSENTIF')) {
    return 'BELUM FULFILL';
  }
  if (text.includes('DAPAT INSENTIF')) {
    return 'FULFILL';
  }
  return 'BELUM FULFILL';
}

export async function loadSmtBundle(): Promise<SmtSheetBundle> {
  const rows = await fetchCSV(SMT_URL);
  const top4Candidates: RacerItem[] = [];
  const tickerItems: SmtTickerItem[] = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!Array.isArray(row)) continue;

    const rawName = (row[COL_C_IDX] || '').trim();
    const rawSales = row[COL_BQ_IDX];
    const rawPct = row[COL_BR_IDX];
    const rawBu = row[COL_BU_IDX];

    if (isIgnoredLabel(rawName)) continue;

    const sales = parseCurrencyIDR(rawSales);

    // Top 4 SMT Race (by Total Sales BQ)
    if (Number.isFinite(sales) && sales > 0) {
      top4Candidates.push({ name: rawName, value: sales });
    }

    // Running Text Ticker: rows 12 downward (index >= 11) with valid name & percent
    if (i >= 11) {
      const pct = parsePercent(rawPct);
      const safeSales = Number.isFinite(sales) ? sales : 0;
      const safePct = Number.isFinite(pct) ? pct : 0;

      // Include every sales row from row 12 downward that has a name
      tickerItems.push({
        name: rawName,
        sales: safeSales,
        percent: safePct,
        fulfillStatus: parseFulfillStatus(rawBu),
      });
    }
  }

  if (top4Candidates.length === 0) {
    throw new Error('Data SMT kosong atau format kolom tidak sesuai.');
  }

  top4Candidates.sort((a, b) => b.value - a.value);

  // Urutkan running text dari Persentase (BR) tertinggi ke terendah
  tickerItems.sort((a, b) => {
    if (Math.abs(b.percent - a.percent) > 0.0001) {
      return b.percent - a.percent;
    }
    return b.sales - a.sales;
  });

  return {
    top4: top4Candidates.slice(0, 4),
    tickerItems,
  };
}

export async function loadPolisZonesData(): Promise<PolisZoneItem[]> {
  let rows: string[][];
  try {
    rows = await fetchCSV(POLIS_GVIZ_URL);
  } catch {
    rows = await fetchCSV(POLIS_EXPORT_URL);
  }

  const zones: PolisZoneItem[] = [];
  // Rows 8..11 (1-based) -> index 7..10
  for (let r = 8; r <= 11; r++) {
    const row = rows[r - 1];
    if (!Array.isArray(row)) continue;

    // Zona name sits in Col D (idx 3), or scan first non-empty text cell before Col G
    let rawZone = (row[3] || '').trim();
    if (!rawZone) {
      for (let c = 0; c < 6; c++) {
        const candidate = (row[c] || '').trim();
        if (candidate && Number.isNaN(Number(candidate))) {
          rawZone = candidate;
          break;
        }
      }
    }

    const pct = parsePercent(row[6]); // Col G (idx 6)
    if (!rawZone || !Number.isFinite(pct)) continue;

    zones.push({ name: rawZone, percent: pct });
  }

  if (zones.length === 0) {
    throw new Error('Data Battle Zona Polis (baris 8-11 kolom G) kosong.');
  }

  zones.sort((a, b) => b.percent - a.percent);
  return zones;
}

function getCell(rows: string[][], colLetter: string, rowNumber1Based: number): string {
  const rIdx = rowNumber1Based - 1;
  const cIdx = colLetterToIndex(colLetter);
  return rows[rIdx]?.[cIdx] ?? '';
}

function sortZones(zones: ZoneRaceItem[]): ZoneRaceItem[] {
  return [...zones].sort((a, b) => {
    if (Math.abs(b.mtdPercent - a.mtdPercent) > 0.0001) {
      return b.mtdPercent - a.mtdPercent;
    }
    return b.todayPercent - a.todayPercent;
  });
}

function safeNum(val: number, fallback = 0): number {
  return Number.isFinite(val) ? val : fallback;
}

function extractStoreDashboardFromExactRows(rows: string[][]): StoreDashboardData {
  const psParsed: RacerItem[] = [];
  for (let r = 24; r <= 57; r++) {
    const row = rows[r - 1];
    if (!Array.isArray(row)) continue;
    const rawDept = (row[2] || '').trim();
    const rawPct = row[7];
    if (isIgnoredLabel(rawDept)) continue;
    const pct = parsePercent(rawPct);
    if (!Number.isFinite(pct) || pct < 0) continue;
    psParsed.push({ name: rawDept, value: pct });
  }

  if (psParsed.length === 0) {
    throw new Error('Data PS pada sheet AD (JPG) (C24:H57) kosong atau format tidak sesuai.');
  }
  psParsed.sort((a, b) => b.value - a.value);

  const todayMetrics: TodayMetricItem[] = [
    {
      label: 'Sales Today',
      value: safeNum(parseCurrencyIDR(getCell(rows, 'E', 7))),
      percent: safeNum(parsePercent(getCell(rows, 'F', 7))),
    },
    {
      label: 'Furnipro Today',
      value: safeNum(parseCurrencyIDR(getCell(rows, 'E', 11))),
      percent: safeNum(parsePercent(getCell(rows, 'F', 11))),
    },
    {
      label: 'Comser Today',
      value: safeNum(parseCurrencyIDR(getCell(rows, 'E', 16))),
      percent: safeNum(parsePercent(getCell(rows, 'F', 16))),
    },
  ];

  const zones = sortZones([
    {
      name: 'Living Zone',
      todayPercent: safeNum(parsePercent(getCell(rows, 'F', 32))),
      mtdPercent: safeNum(parsePercent(getCell(rows, 'H', 32))),
    },
    {
      name: 'Dining Zone',
      todayPercent: safeNum(parsePercent(getCell(rows, 'F', 45))),
      mtdPercent: safeNum(parsePercent(getCell(rows, 'H', 45))),
    },
    {
      name: 'Sleeping Zone',
      todayPercent: safeNum(parsePercent(getCell(rows, 'F', 52))),
      mtdPercent: safeNum(parsePercent(getCell(rows, 'H', 52))),
    },
    {
      name: 'Commercial Zone',
      todayPercent: safeNum(parsePercent(getCell(rows, 'F', 58))),
      mtdPercent: safeNum(parsePercent(getCell(rows, 'H', 58))),
    },
  ]);

  const stdTodayPercent = safeNum(parsePercent(getCell(rows, 'H', 4)));
  const mtdPercent = safeNum(parsePercent(getCell(rows, 'G', 7)));
  const diffPercent = safeNum(parsePercent(getCell(rows, 'H', 7)));
  const diffValue = safeNum(parseCurrencyIDR(getCell(rows, 'I', 7)));
  const goesTo100Value = safeNum(parseCurrencyIDR(getCell(rows, 'O', 4)));

  let mtdActualValue = parseCurrencyIDR(getCell(rows, 'G', 75));
  if (!Number.isFinite(mtdActualValue) || mtdActualValue <= 0) {
    mtdActualValue = parseCurrencyIDR(getCell(rows, 'AJ', 70));
  }
  if (!Number.isFinite(mtdActualValue) || mtdActualValue <= 0) {
    const target100 = parseCurrencyIDR(getCell(rows, 'Y', 7));
    if (Number.isFinite(target100) && Number.isFinite(goesTo100Value)) {
      mtdActualValue = target100 + goesTo100Value;
    } else {
      mtdActualValue = 0;
    }
  }

  return {
    psTop3: psParsed.slice(0, 3),
    todayMetrics,
    zones,
    mtdStore: {
      stdTodayPercent,
      mtdPercent,
      diffPercent,
      diffValue,
      goesTo100Value,
      mtdActualValue,
      target40MValue: TARGET_40M,
    },
  };
}

async function loadStoreDashboardViaGvizRanges(): Promise<StoreDashboardData> {
  const [
    psRows,
    row4H,
    row4O,
    row7,
    row11,
    row16,
    row32,
    row45,
    row52,
    row58,
    row75G,
    row7Y,
  ] = await Promise.all([
    fetchCSV(gvizAdUrl('C24:H57')),
    fetchCSV(gvizAdUrl('H4:H4')),
    fetchCSV(gvizAdUrl('O4:O4')),
    fetchCSV(gvizAdUrl('E7:I7')),
    fetchCSV(gvizAdUrl('E11:F11')),
    fetchCSV(gvizAdUrl('E16:F16')),
    fetchCSV(gvizAdUrl('F32:H32')),
    fetchCSV(gvizAdUrl('F45:H45')),
    fetchCSV(gvizAdUrl('F52:H52')),
    fetchCSV(gvizAdUrl('F58:H58')),
    fetchCSV(gvizAdUrl('G75:G75')),
    fetchCSV(gvizAdUrl('Y7:Y7')),
  ]);

  const psParsed: RacerItem[] = [];
  for (const row of psRows) {
    if (!Array.isArray(row)) continue;
    const rawDept = (row[0] || '').trim();
    const rawPct = row[5];
    if (isIgnoredLabel(rawDept)) continue;
    const pct = parsePercent(rawPct);
    if (!Number.isFinite(pct) || pct < 0) continue;
    psParsed.push({ name: rawDept, value: pct });
  }

  if (psParsed.length === 0) {
    throw new Error('Data PS pada sheet AD (JPG) (C24:H57) kosong.');
  }
  psParsed.sort((a, b) => b.value - a.value);

  const goesTo100Value = safeNum(parseCurrencyIDR(row4O[0]?.[0]));
  let mtdActualValue = parseCurrencyIDR(row75G[0]?.[0]);
  if (!Number.isFinite(mtdActualValue) || mtdActualValue <= 0) {
    const target100 = parseCurrencyIDR(row7Y[0]?.[0]);
    mtdActualValue = Number.isFinite(target100) ? target100 + goesTo100Value : 0;
  }

  return {
    psTop3: psParsed.slice(0, 3),
    todayMetrics: [
      {
        label: 'Sales Today',
        value: safeNum(parseCurrencyIDR(row7[0]?.[0])),
        percent: safeNum(parsePercent(row7[0]?.[1])),
      },
      {
        label: 'Furnipro Today',
        value: safeNum(parseCurrencyIDR(row11[0]?.[0])),
        percent: safeNum(parsePercent(row11[0]?.[1])),
      },
      {
        label: 'Comser Today',
        value: safeNum(parseCurrencyIDR(row16[0]?.[0])),
        percent: safeNum(parsePercent(row16[0]?.[1])),
      },
    ],
    zones: sortZones([
      {
        name: 'Living Zone',
        todayPercent: safeNum(parsePercent(row32[0]?.[0])),
        mtdPercent: safeNum(parsePercent(row32[0]?.[2])),
      },
      {
        name: 'Dining Zone',
        todayPercent: safeNum(parsePercent(row45[0]?.[0])),
        mtdPercent: safeNum(parsePercent(row45[0]?.[2])),
      },
      {
        name: 'Sleeping Zone',
        todayPercent: safeNum(parsePercent(row52[0]?.[0])),
        mtdPercent: safeNum(parsePercent(row52[0]?.[2])),
      },
      {
        name: 'Commercial Zone',
        todayPercent: safeNum(parsePercent(row58[0]?.[0])),
        mtdPercent: safeNum(parsePercent(row58[0]?.[2])),
      },
    ]),
    mtdStore: {
      stdTodayPercent: safeNum(parsePercent(row4H[0]?.[0])),
      mtdPercent: safeNum(parsePercent(row7[0]?.[2])),
      diffPercent: safeNum(parsePercent(row7[0]?.[3])),
      diffValue: safeNum(parseCurrencyIDR(row7[0]?.[4])),
      goesTo100Value,
      mtdActualValue,
      target40MValue: TARGET_40M,
    },
  };
}

export async function loadStoreDashboardData(): Promise<StoreDashboardData> {
  try {
    const rows = await fetchCSV(AD_JPG_EXPORT_URL);
    return extractStoreDashboardFromExactRows(rows);
  } catch {
    return loadStoreDashboardViaGvizRanges();
  }
}
