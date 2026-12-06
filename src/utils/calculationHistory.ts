import type { ExpressionSnapshot, MeasurementParts, Operator } from './inchDoraMath';

export interface HistoryEntry {
  id: string;
  timestamp: number;
  left: MeasurementParts;
  operator: Operator;
  right: MeasurementParts;
  result: MeasurementParts;
}

const HISTORY_STORAGE_KEY = 'inch_dora_calc_history_v1';
const MAX_HISTORY_ENTRIES = 500;

function isValidMeasurementParts(value: unknown): value is MeasurementParts {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.negative === 'boolean' &&
    typeof v.inches === 'number' &&
    Number.isFinite(v.inches) &&
    typeof v.dora === 'number' &&
    Number.isFinite(v.dora) &&
    typeof v.halfDora === 'boolean'
  );
}

function isValidOperator(op: unknown): op is Operator {
  return op === '+' || op === '-' || op === '×' || op === '÷';
}

function isValidHistoryEntry(item: unknown): item is HistoryEntry {
  if (!item || typeof item !== 'object') return false;
  const entry = item as Record<string, unknown>;
  return (
    typeof entry.id === 'string' &&
    typeof entry.timestamp === 'number' &&
    Number.isFinite(entry.timestamp) &&
    isValidMeasurementParts(entry.left) &&
    isValidOperator(entry.operator) &&
    isValidMeasurementParts(entry.right) &&
    isValidMeasurementParts(entry.result)
  );
}

export function loadCalculationHistory(): HistoryEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidHistoryEntry);
  } catch {
    return [];
  }
}

export function saveCalculationHistory(entries: HistoryEntry[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(entries.slice(0, MAX_HISTORY_ENTRIES))
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createHistoryEntry(snapshot: ExpressionSnapshot): HistoryEntry | null {
  if (!snapshot.result) return null;
  const uniqueSuffix = Math.random().toString(36).slice(2, 8);
  return {
    id: `${Date.now()}-${uniqueSuffix}`,
    timestamp: Date.now(),
    left: snapshot.left,
    operator: snapshot.operator,
    right: snapshot.right,
    result: snapshot.result,
  };
}

export function formatHistoryDate(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleDateString();
  }
}

export function formatHistoryTime(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleTimeString();
  }
}
