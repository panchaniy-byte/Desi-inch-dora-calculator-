/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, History, Ruler } from 'lucide-react';
import { CalculatorDisplay } from './components/CalculatorDisplay';
import { CalculatorKeypad } from './components/CalculatorKeypad';
import { HistoryScreen } from './components/HistoryScreen';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { UserManualScreen } from './components/UserManualScreen';
import {
  type HistoryEntry,
  createHistoryEntry,
  loadCalculationHistory,
  saveCalculationHistory,
} from './utils/calculationHistory';
import {
  type CalculatorState,
  type Operator,
  createInitialCalculatorState,
  handleAllClear,
  handleBackspace,
  handleDigitInput,
  handleDoraInput,
  handleEqualsInput,
  handleHalfDoraInput,
  handleOperatorInput,
} from './utils/inchDoraMath';

type ActiveScreen = 'calculator' | 'manual' | 'history';

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>('calculator');
  const [calcState, setCalcState] = useState<CalculatorState>(() =>
    createInitialCalculatorState()
  );
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>(() =>
    loadCalculationHistory()
  );
  const lastSavedEvalIdRef = useRef<number>(0);

  // Automatically save each completed '=' calculation once with local date and time
  useEffect(() => {
    if (
      calcState.lastEvaluationId > 0 &&
      calcState.lastEvaluationId !== lastSavedEvalIdRef.current &&
      calcState.currentExpression?.result
    ) {
      lastSavedEvalIdRef.current = calcState.lastEvaluationId;
      const entry = createHistoryEntry(calcState.currentExpression);
      if (entry) {
        setHistoryEntries((prev) => {
          const updated = [entry, ...prev];
          saveCalculationHistory(updated);
          return updated;
        });
      }
    }
  }, [calcState.lastEvaluationId, calcState.currentExpression]);

  const onDigit = useCallback((digit: string) => {
    setCalcState((prev) => handleDigitInput(prev, digit));
  }, []);

  const onOperator = useCallback((op: Operator) => {
    setCalcState((prev) => handleOperatorInput(prev, op));
  }, []);

  const onDora = useCallback(() => {
    setCalcState((prev) => handleDoraInput(prev));
  }, []);

  const onHalfDora = useCallback(() => {
    setCalcState((prev) => handleHalfDoraInput(prev));
  }, []);

  const onAllClear = useCallback(() => {
    setCalcState((prev) => handleAllClear(prev));
  }, []);

  const onBackspace = useCallback(() => {
    setCalcState((prev) => handleBackspace(prev));
  }, []);

  const onEquals = useCallback(() => {
    setCalcState((prev) => handleEqualsInput(prev));
  }, []);

  const onDeleteHistoryEntry = useCallback((id: string) => {
    setHistoryEntries((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveCalculationHistory(updated);
      return updated;
    });
  }, []);

  const onClearHistory = useCallback(() => {
    setHistoryEntries([]);
    saveCalculationHistory([]);
  }, []);

  // Keyboard support for desktop / external Android keyboards
  useEffect(() => {
    if (screen !== 'calculator') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        onDigit(e.key);
      } else if (e.key === '+') {
        e.preventDefault();
        onOperator('+');
      } else if (e.key === '-') {
        e.preventDefault();
        onOperator('-');
      } else if (e.key === '*') {
        e.preventDefault();
        onOperator('×');
      } else if (e.key === '/') {
        e.preventDefault();
        onOperator('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        onEquals();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        onBackspace();
      } else if (e.key === 'Escape' || e.key === 'Delete') {
        e.preventDefault();
        onAllClear();
      } else if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        onDora();
      } else if (e.key === '"' || e.key === "'") {
        e.preventDefault();
        onHalfDora();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    screen,
    onDigit,
    onOperator,
    onEquals,
    onBackspace,
    onAllClear,
    onDora,
    onHalfDora,
  ]);

  if (screen === 'manual') {
    return (
      <>
        <UserManualScreen onBackToCalculator={() => setScreen('calculator')} />
        <OfflineIndicator />
      </>
    );
  }

  if (screen === 'history') {
    return (
      <>
        <HistoryScreen
          entries={historyEntries}
          onBack={() => setScreen('calculator')}
          onDeleteEntry={onDeleteHistoryEntry}
          onClearHistory={onClearHistory}
        />
        <OfflineIndicator />
      </>
    );
  }

  const isDoraMode =
    calcState.currentOperand.mode === 'dora' && calcState.currentOperand.dora === '';

  return (
    <div className="min-h-dvh w-full bg-[#F4F5F7] text-[#1E293B] flex flex-col items-center justify-center sm:py-5 sm:px-4 overflow-x-hidden">
      {/* Main Calculator Chassis */}
      <div className="w-full max-w-[460px] min-h-dvh sm:min-h-0 sm:rounded-3xl bg-[#F8FAFC] sm:bg-white sm:border sm:border-[#E2E8F0] sm:shadow-[0_14px_40px_rgba(15,23,42,0.08)] flex flex-col justify-between px-3.5 pt-3.5 pb-4 sm:p-5 gap-3 sm:gap-3.5">
        {/* Application Header */}
        <header className="flex items-center justify-between gap-2.5 px-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center shrink-0 shadow-[0_1px_3px_rgba(13,148,136,0.08)]">
              <Ruler className="w-4 h-4 text-[#0F766E]" />
            </div>
            <div className="min-w-0">
              <h1 className="tracking-tight leading-tight truncate">
                <span className="text-[12.5px] sm:text-[13.5px] font-extrabold text-[#0F172A]">INCH</span>
                <span className="text-[10px] sm:text-[11px] font-light text-[#64748B]">-DORA / </span>
                <span className="text-[12.5px] sm:text-[13.5px] font-extrabold text-[#0F172A]">INCH</span>
                <span className="text-[10px] sm:text-[11px] font-light text-[#64748B]">-AANI CALCULATOR</span>
              </h1>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] truncate">
                Aluminium Fabrication Precision
              </p>
            </div>
          </div>

          <PWAInstallButton />
        </header>

        {/* White Digital Measurement Display */}
        <CalculatorDisplay state={calcState} />

        {/* 5-Row Precision Keypad */}
        <main className="flex flex-col gap-2.5 sm:gap-3 flex-1 justify-end">
          <CalculatorKeypad
            isDoraMode={isDoraMode}
            activeOperator={
              calcState.leftOperand !== null &&
              calcState.pendingOperator !== null &&
              calcState.currentOperand.inches === '' &&
              calcState.currentOperand.dora === '' &&
              !calcState.currentOperand.halfDora
                ? calcState.pendingOperator
                : null
            }
            onDigit={onDigit}
            onOperator={onOperator}
            onDora={onDora}
            onHalfDora={onHalfDora}
            onAllClear={onAllClear}
            onBackspace={onBackspace}
            onEquals={onEquals}
          />

          {/* Bottom Utility Action Row: HISTORY & USER MANUAL (उपयोग कैसे करें) */}
          <div className="flex items-stretch gap-2.5 sm:gap-3 w-full">
            <button
              type="button"
              onClick={() => setScreen('history')}
              className="min-h-[48px] sm:min-h-[52px] shrink-0 rounded-2xl bg-[#FFFFFF] hover:bg-[#F1F5F9] active:bg-[#E2E8F0] active:scale-[0.985] border border-[#DCE3EA] hover:border-[#5EEAD4] text-[#1E293B] shadow-[0_2px_8px_rgba(15,23,42,0.05)] flex items-center justify-center gap-1.5 px-3.5 sm:px-4 transition-all duration-100 select-none touch-manipulation whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <History className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span className="text-xs sm:text-sm font-bold tracking-wide uppercase">
                HISTORY
              </span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('manual')}
              className="flex-1 min-w-0 min-h-[48px] sm:min-h-[52px] rounded-2xl bg-[#FFFFFF] hover:bg-[#F1F5F9] active:bg-[#E2E8F0] active:scale-[0.985] border border-[#DCE3EA] hover:border-[#5EEAD4] text-[#1E293B] shadow-[0_2px_8px_rgba(15,23,42,0.05)] flex items-center justify-center gap-2 px-3 transition-all duration-100 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <BookOpen className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold tracking-wide text-center leading-tight">
                USER MANUAL (उपयोग कैसे करें)
              </span>
            </button>
          </div>
        </main>
      </div>

      <OfflineIndicator />
    </div>
  );
}
