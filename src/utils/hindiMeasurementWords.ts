import type { MeasurementParts } from './inchDoraMath';

const HINDI_UNITS_0_TO_19 = [
  'शून्य',
  'एक',
  'दो',
  'तीन',
  'चार',
  'पाँच',
  'छह',
  'सात',
  'आठ',
  'नौ',
  'दस',
  'ग्यारह',
  'बारह',
  'तेरह',
  'चौदह',
  'पंद्रह',
  'सोलह',
  'सत्रह',
  'अठारह',
  'उन्नीस',
];

const HINDI_20_TO_39 = [
  'बीस',
  'इक्कीस',
  'बाईस',
  'तेईस',
  'चौबीस',
  'पच्चीस',
  'छब्बीस',
  'सत्ताईस',
  'अट्ठाईस',
  'उनतीस',
  'तीस',
  'इकतीस',
  'बत्तीस',
  'तैंतीस',
  'चौंतीस',
  'पैंतीस',
  'छत्तीस',
  'सैंतीस',
  'अड़तीस',
  'उनतालीस',
];

const HINDI_40_TO_59 = [
  'चालीस',
  'इकतालीस',
  'बयालीस',
  'तैंतालीस',
  'चवालीस',
  'पैंतालीस',
  'छियालीस',
  'सैंतालीस',
  'अड़तालीस',
  'उनचास',
  'पचास',
  'इक्यावन',
  'बावन',
  'तिरेपन',
  'चौवन',
  'पचपन',
  'छप्पन',
  'सत्तावन',
  'अट्ठावन',
  'उनसठ',
];

const HINDI_60_TO_79 = [
  'साठ',
  'इकसठ',
  'बासठ',
  'तिरेसठ',
  'चौंसठ',
  'पैंसठ',
  'छियासठ',
  'सड़सठ',
  'अड़सठ',
  'उनहत्तर',
  'सत्तर',
  'इकहत्तर',
  'बहत्तर',
  'तिहत्तर',
  'चौहत्तर',
  'पचहत्तर',
  'छिहत्तर',
  'सतहत्तर',
  'अठहत्तर',
  'उनासी',
];

const HINDI_80_TO_99 = [
  'अस्सी',
  'इक्यासी',
  'बयासी',
  'तिरासी',
  'चौरासी',
  'पचासी',
  'छियासी',
  'सत्तासी',
  'अट्ठासी',
  'नवासी',
  'नब्बे',
  'इक्यानवे',
  'बानवे',
  'तिरानवे',
  'चौरानवे',
  'पचानवे',
  'छियानवे',
  'सत्तानवे',
  'अट्ठानवे',
  'निन्यानवे',
];

const HINDI_0_TO_99 = [
  ...HINDI_UNITS_0_TO_19,
  ...HINDI_20_TO_39,
  ...HINDI_40_TO_59,
  ...HINDI_60_TO_79,
  ...HINDI_80_TO_99,
];

export function numberToHindiWords(num: number): string {
  const n = Math.floor(Math.abs(num));
  if (!Number.isFinite(n)) return '';
  if (n < 100) return HINDI_0_TO_99[n] ?? '';

  const segments: string[] = [];

  const crore = Math.floor(n / 10000000);
  if (crore > 0) {
    segments.push(`${numberToHindiWords(crore)} करोड़`);
  }

  const lakh = Math.floor((n % 10000000) / 100000);
  if (lakh > 0) {
    segments.push(`${numberToHindiWords(lakh)} लाख`);
  }

  const thousand = Math.floor((n % 100000) / 1000);
  if (thousand > 0) {
    segments.push(`${numberToHindiWords(thousand)} हजार`);
  }

  const hundred = Math.floor((n % 1000) / 100);
  if (hundred > 0) {
    segments.push(`${HINDI_0_TO_99[hundred]} सौ`);
  }

  const remainder = n % 100;
  if (remainder > 0) {
    segments.push(HINDI_0_TO_99[remainder]);
  }

  return segments.join(' ');
}

export function measurementToHindiWords(
  parts: MeasurementParts,
  options?: { isDoraPending?: boolean }
): string {
  const tokens: string[] = [];

  if (parts.negative) {
    tokens.push('माइनस');
  }

  const hasSubUnits = parts.dora > 0 || parts.halfDora;

  if (parts.inches > 0 || !hasSubUnits) {
    tokens.push(`${numberToHindiWords(parts.inches)} इंच`);
  }

  if (parts.dora > 0) {
    tokens.push(`${numberToHindiWords(parts.dora)} दोरा`);
  } else if (options?.isDoraPending) {
    tokens.push('दोरा (1–7)');
  }

  if (parts.halfDora) {
    tokens.push('आधा दोरा');
  }

  return tokens.join(' ');
}
