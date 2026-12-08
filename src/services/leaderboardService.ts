import Papa from 'papaparse';

export interface RacerItem {
  name: string;
  value: number;
}

export type RaceMode = 'smt' | 'ps';
export type RiderGender = 'female' | 'male' | 'team';

const SMT_SHEET_ID = '1jVxJJ7fUdLFeS2HMD-ZsJ5YSHAmHBm1TEGZaHiJb-G8';
const SMT_SHEET_NAME = 'All';

const PS_SHEET_ID = '1wkB6wKE-PrMVC5DiVqcmCNJ-h_PiQJcNbmz-cg0rfWo';
const PS_SHEET_NAME = 'AD (JPG)';
const PS_GID = '194619427';

const SMT_URL = `https://docs.google.com/spreadsheets/d/${SMT_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(SMT_SHEET_NAME)}&headers=0`;
const PS_URL_RANGE = `https://docs.google.com/spreadsheets/d/${PS_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(PS_SHEET_NAME)}&range=C24:H57&headers=0`;
const PS_URL_GID_RANGE = `https://docs.google.com/spreadsheets/d/${PS_SHEET_ID}/gviz/tq?tqx=out:csv&gid=${PS_GID}&range=B24:H57&headers=0`;

export const AUTO_REFRESH_SEC = 60;

export const MOCK_SMT: RacerItem[] = [
  { name: 'Putri Amelia', value: 1845250000 },
  { name: 'Muhammad Rizky', value: 1690400000 },
  { name: 'Dewi Anggraini', value: 1520800000 },
  { name: 'Dimas Pratama', value: 1385000000 },
];

export const MOCK_PS: RacerItem[] = [
  { name: 'Kitchen', value: 24.9 },
  { name: 'Home Organizer', value: 16.25 },
  { name: 'Office', value: 15.23 },
];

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

export function parseCurrencyIDR(raw: unknown): number {
  if (raw === null || raw === undefined) return NaN;
  let s = String(raw).trim();
  if (!s || /^[-–—]+$/.test(s) || /#/.test(s)) return NaN;

  s = s.replace(/rp\.?/gi, '').replace(/\s+/g, '');
  if (!/^-?[\d.,]+$/.test(s)) return NaN;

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
  return Number.isFinite(num) ? num : NaN;
}

export function parsePercent(raw: unknown): number {
  if (raw === null || raw === undefined) return NaN;
  let s = String(raw).trim();
  if (!s || /^[-–—]+$/.test(s) || /#/.test(s)) return NaN;

  s = s.replace(/%/g, '').replace(/\s+/g, '');
  if (!/^-?[\d.,]+$/.test(s)) return NaN;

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
  return Number.isFinite(num) ? num : NaN;
}

export function formatIDR(num: number): string {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

export function formatPercent(num: number): string {
  return (
    num.toLocaleString('id-ID', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + '%'
  );
}

function isIgnoredLabel(name: string): boolean {
  if (!name) return true;
  const clean = name.trim();
  if (!clean || /^\d+$/.test(clean)) return true;
  return (
    /^(no|nama|name|smt|sales|ps|dept\.?|departemen|department|divisi|total|grand\s*total|sub\s*total|jumlah|target|pencapaian|mtd|mtd\s*%|ach|achievement|rekap|store|all|summary|all\s*kells?|living\s*zone|dining\s*zone|sleeping\s*zone|commercial\s*zone|achievement\s*dept)$/i.test(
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
  'utami', 'utari', 'ningrum', 'kusuma',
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
  'yudi', 'yusuf', 'zainal', 'zaki', 'zulfikar',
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

export async function loadSMTData(): Promise<RacerItem[]> {
  const rows = await fetchCSV(SMT_URL);
  const parsed: RacerItem[] = [];

  for (const row of rows) {
    if (!Array.isArray(row)) continue;
    const rawName = (row[COL_C_IDX] || '').trim();
    const rawSales = row[COL_BQ_IDX];

    if (isIgnoredLabel(rawName)) continue;
    const sales = parseCurrencyIDR(rawSales);
    if (!Number.isFinite(sales) || sales <= 0) continue;

    parsed.push({ name: rawName, value: sales });
  }

  if (parsed.length === 0) {
    throw new Error('Data SMT kosong atau format kolom tidak sesuai.');
  }

  parsed.sort((a, b) => b.value - a.value);
  return parsed.slice(0, 4);
}

export async function loadPSData(): Promise<RacerItem[]> {
  const parsed: RacerItem[] = [];

  // Prioritas 1: Fetch sheet 'AD (JPG)' range C24:H57 (index 0 = Kolom C, index 5 = Kolom H)
  try {
    const rowsRange = await fetchCSV(PS_URL_RANGE);
    for (const row of rowsRange) {
      if (!Array.isArray(row)) continue;
      const rawDept = (row[0] || '').trim();
      const rawPct = row[5];
      if (isIgnoredLabel(rawDept)) continue;
      const pct = parsePercent(rawPct);
      if (!Number.isFinite(pct) || pct < 0) continue;
      parsed.push({ name: rawDept, value: pct });
    }
  } catch {
    // Fallback ke GID sheet AD (JPG)
  }

  // Prioritas 2: Fallback via GID 194619427 range B24:H57 (index 0 = B, index 1 = C, index 6 = H)
  if (parsed.length === 0) {
    const rowsGid = await fetchCSV(PS_URL_GID_RANGE);
    for (const row of rowsGid) {
      if (!Array.isArray(row)) continue;
      const rawCode = (row[0] || '').trim();
      const rawDept = (row[1] || '').trim();
      const rawPct = row[6];
      if (!rawCode || isIgnoredLabel(rawDept)) continue;
      const pct = parsePercent(rawPct);
      if (!Number.isFinite(pct) || pct < 0) continue;
      parsed.push({ name: rawDept, value: pct });
    }
  }

  if (parsed.length === 0) {
    throw new Error('Data PS pada sheet AD (JPG) (C24:H57) kosong atau format tidak sesuai.');
  }

  parsed.sort((a, b) => b.value - a.value);
  return parsed.slice(0, 3);
}
