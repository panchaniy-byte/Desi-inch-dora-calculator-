import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, History, Trash2 } from 'lucide-react';
import {
  type HistoryEntry,
  formatHistoryDate,
  formatHistoryTime,
} from '../utils/calculationHistory';
import { MeasurementText } from './MeasurementDisplay';

interface HistoryScreenProps {
  entries: HistoryEntry[];
  onBack: () => void;
  onDeleteEntry: (id: string) => void;
  onClearHistory: () => void;
}

const formatOperatorDisplay = (op: HistoryEntry['operator']) => {
  return op === '-' ? '−' : op;
};

export const HistoryScreen: React.FC<HistoryScreenProps> = ({
  entries,
  onBack,
  onDeleteEntry,
  onClearHistory,
}) => {
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const handleConfirmClear = () => {
    onClearHistory();
    setShowConfirmClear(false);
  };

  return (
    <div className="min-h-dvh bg-[#F4F5F7] text-[#1E293B] flex flex-col">
      {/* Sticky Header with BACK & CLEAR HISTORY */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 py-3 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] active:scale-[0.97] text-[#1E293B] border border-[#CBD5E1] inline-flex items-center gap-2 text-sm font-semibold tracking-wide transition-all duration-100 touch-manipulation whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <ArrowLeft className="w-4 h-4 text-[#0F766E]" />
            <span>BACK</span>
          </button>

          <div className="text-center min-w-0 flex-1">
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-[#1E293B] truncate">
              HISTORY
            </h1>
            <p className="truncate">
              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0F172A]">INCH</span>
              <span className="text-[8px] sm:text-[9px] font-light text-[#64748B]">-DORA / </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0F172A]">INCH</span>
              <span className="text-[8px] sm:text-[9px] font-light text-[#64748B]">-AANI CALCULATOR</span>
            </p>
          </div>

          {entries.length > 0 ? (
            <button
              type="button"
              onClick={() => setShowConfirmClear(true)}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FFF1E6] hover:bg-[#FFE4CC] active:scale-[0.97] text-[#C2410C] border border-[#FDBA74] inline-flex items-center gap-1.5 text-xs font-bold tracking-wide transition-all duration-100 touch-manipulation whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <Trash2 className="w-3.5 h-3.5 shrink-0" />
              <span>CLEAR HISTORY</span>
            </button>
          ) : (
            <div className="w-[72px] shrink-0" aria-hidden="true" />
          )}
        </div>
      </header>

      {/* Scrollable History List */}
      <main className="flex-1 overflow-y-auto px-4 py-5">
        <div className="max-w-2xl mx-auto">
          {entries.length === 0 ? (
            <div className="my-8 rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_16px_rgba(15,23,42,0.05)] p-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center mx-auto mb-4">
                <History className="w-6 h-6 text-[#0F766E]" />
              </div>
              <p className="text-base sm:text-lg font-semibold text-[#1E293B]">
                No calculation history available
              </p>
            </div>
          ) : (
            <ul className="space-y-3" aria-label="Calculation history entries">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] px-4 py-3.5 transition-colors"
                >
                  {/* Top Row: Date, Exact Time (with seconds), Delete Button */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F1F5F9]">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#475569] tabular-nums">
                      <span className="inline-flex items-center gap-1.5 text-[#1E293B] font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                        <span>{formatHistoryDate(entry.timestamp)}</span>
                      </span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#475569]">
                        <Clock className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                        <span>{formatHistoryTime(entry.timestamp)}</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={`Delete calculation from ${formatHistoryDate(entry.timestamp)} at ${formatHistoryTime(entry.timestamp)}`}
                      className="min-h-[44px] min-w-[44px] -my-2 -mr-2 rounded-xl text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEF2F2] active:scale-[0.95] flex items-center justify-center transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Calculation Breakdown Row */}
                  <div className="pt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2">
                    <div className="font-digital text-xl sm:text-2xl font-normal text-[#334155] flex flex-wrap items-baseline gap-x-2">
                      <MeasurementText
                        parts={entry.left}
                        supClassName="text-[#64748B]"
                        quoteClassName="text-[#94A3B8]"
                      />
                      <span className="text-[#EA580C] font-medium">
                        {formatOperatorDisplay(entry.operator)}
                      </span>
                      <MeasurementText
                        parts={entry.right}
                        supClassName="text-[#64748B]"
                        quoteClassName="text-[#94A3B8]"
                      />
                      <span className="text-[#94A3B8] font-normal">=</span>
                    </div>

                    <div className="font-digital text-2xl sm:text-3xl font-medium text-[#1E293B] ml-auto">
                      <MeasurementText
                        parts={entry.result}
                        supClassName="text-[#64748B]"
                        quoteClassName="text-[#94A3B8]"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {/* Confirmation Modal for CLEAR HISTORY */}
      {showConfirmClear && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-history-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-xl text-[#1E293B]">
            <h2 id="clear-history-title" className="text-base font-bold text-[#1E293B]">
              Clear All History?
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              This will permanently remove all saved calculation records from this device.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmClear(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-sm font-semibold text-[#334155] border border-[#CBD5E1] transition-colors touch-manipulation"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-sm font-semibold text-white transition-colors touch-manipulation"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
