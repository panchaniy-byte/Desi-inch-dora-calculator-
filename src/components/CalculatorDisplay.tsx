import React, { useCallback, useLayoutEffect, useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  type CalculatorState,
  calculateUnits,
  hasAnyInput,
  operandToParts,
  operandToUnits,
  unitsToParts,
} from '../utils/inchDoraMath';
import { measurementToHindiWords } from '../utils/hindiMeasurementWords';
import { ExpressionLine, MeasurementText } from './MeasurementDisplay';

interface AutoFitDisplayLineProps {
  fitKey: string;
  baseMaxPx: number;
  smMaxPx: number;
  minPx?: number;
  className?: string;
  children: React.ReactNode;
}

const AutoFitDisplayLine: React.FC<AutoFitDisplayLineProps> = ({
  fitKey,
  baseMaxPx,
  smMaxPx,
  minPx = 16,
  className = '',
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const fitText = useCallback(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const isWide = typeof window !== 'undefined' && window.innerWidth >= 640;
    const maxPx = isWide ? smMaxPx : baseMaxPx;

    inner.style.fontSize = `${maxPx}px`;
    const availableWidth = container.clientWidth;
    const neededWidth = inner.scrollWidth;

    if (availableWidth > 0 && neededWidth > availableWidth) {
      let scaled = Math.max(minPx, Math.floor((maxPx * (availableWidth - 2)) / neededWidth));
      inner.style.fontSize = `${scaled}px`;

      while (scaled > minPx && inner.scrollWidth > container.clientWidth) {
        scaled -= 1;
        inner.style.fontSize = `${scaled}px`;
      }
    }
  }, [baseMaxPx, smMaxPx, minPx]);

  useLayoutEffect(() => {
    fitText();
  }, [fitKey, fitText]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      fitText();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [fitText]);

  return (
    <div
      ref={containerRef}
      className="w-full min-w-0 flex items-center justify-end overflow-hidden pt-2 pb-0.5"
    >
      <div
        ref={innerRef}
        className={`font-digital whitespace-nowrap leading-[1.15] tracking-tight text-right ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

interface CalculatorDisplayProps {
  state: CalculatorState;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({ state }) => {
  const {
    currentOperand,
    leftOperand,
    pendingOperator,
    lastResultUnits,
    justEvaluated,
    currentExpression,
    previousExpression,
    error,
    hint,
  } = state;

  const isDoraMode = currentOperand.mode === 'dora' && currentOperand.dora === '';
  const leftParts = leftOperand ? operandToParts(leftOperand) : null;
  const currentParts = operandToParts(currentOperand);

  // Compute live preview when typing second operand (A <op> B) before pressing '='
  let previewParts = null;
  let previewError: string | null = null;
  if (!justEvaluated && !error && leftOperand && pendingOperator && hasAnyInput(currentOperand)) {
    const calc = calculateUnits(
      operandToUnits(leftOperand),
      pendingOperator,
      operandToUnits(currentOperand)
    );
    if (calc.error === null) {
      previewParts = unitsToParts(calc.units);
    } else {
      previewError = calc.error;
    }
  }

  const finalResultParts =
    justEvaluated && lastResultUnits !== null ? unitsToParts(lastResultUnits) : null;

  const liveHindiWords =
    justEvaluated && finalResultParts
      ? measurementToHindiWords(finalResultParts)
      : leftParts && pendingOperator
        ? hasAnyInput(currentOperand) || isDoraMode
          ? measurementToHindiWords(currentParts, { isDoraPending: isDoraMode })
          : measurementToHindiWords(leftParts)
        : measurementToHindiWords(currentParts, { isDoraPending: isDoraMode });

  const middleFitKey =
    justEvaluated && currentExpression
      ? `expr:${currentExpression.left.negative}${currentExpression.left.inches}.${currentExpression.left.dora}.${currentExpression.left.halfDora}${currentExpression.operator}${currentExpression.right.negative}${currentExpression.right.inches}.${currentExpression.right.dora}.${currentExpression.right.halfDora}`
      : leftParts && pendingOperator
        ? `comp:${leftParts.negative}${leftParts.inches}.${leftParts.dora}.${leftParts.halfDora}${pendingOperator}${currentParts.negative}${currentParts.inches}.${currentParts.dora}.${currentParts.halfDora}.${isDoraMode}`
        : `curr:${currentParts.negative}${currentParts.inches}.${currentParts.dora}.${currentParts.halfDora}.${isDoraMode}`;

  const bottomFitKey = finalResultParts
    ? `res:${finalResultParts.negative}${finalResultParts.inches}.${finalResultParts.dora}.${finalResultParts.halfDora}`
    : previewParts
      ? `prev:${previewParts.negative}${previewParts.inches}.${previewParts.dora}.${previewParts.halfDora}`
      : 'zero';

  return (
    <section
      aria-label="Calculator Digital Measurement Display"
      className="relative w-full rounded-2xl bg-[#FFFFFF] text-[#1E293B] border border-[#DCE3EA] shadow-[0_4px_16px_rgba(15,23,42,0.05),inset_0_1px_4px_rgba(15,23,42,0.03)] px-4 py-3 sm:px-5 sm:py-4 flex flex-col justify-between min-h-[186px] sm:min-h-[212px] overflow-hidden"
    >
      {/* Top Row: Mode Status & Previous Calculation */}
      <div className="flex items-start justify-between gap-2 min-h-[24px]">
        <div className="shrink-0 flex items-center gap-1.5 pt-0.5">
          <span
            className={`px-2 py-0.5 rounded-md border whitespace-nowrap inline-flex items-baseline ${
              isDoraMode
                ? 'bg-[#E6F7F5] border-[#99F6E4]'
                : 'bg-[#F1F5F9] border-[#E2E8F0]'
            }`}
          >
            {isDoraMode ? (
              <span className="text-[9px] sm:text-[10px] font-light tracking-wide text-[#0F766E]/75">
                DORA (दोरा) 1–7
              </span>
            ) : (
              <>
                <span className="text-[10px] sm:text-[11px] font-extrabold tracking-wide text-[#0F172A]">
                  INCH
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-light text-[#64748B] ml-1">
                  · Aani
                </span>
              </>
            )}
          </span>
        </div>

        <div className="text-right text-sm sm:text-base font-medium text-slate-500 font-digital leading-tight overflow-x-auto no-scrollbar max-w-full">
          {justEvaluated && currentExpression ? (
            <ExpressionLine
              snapshot={currentExpression}
              includeResult={false}
              supClassName="text-[#64748B]"
            />
          ) : previousExpression ? (
            <ExpressionLine
              snapshot={previousExpression}
              includeResult={true}
              supClassName="text-[#64748B]"
            />
          ) : (
            <span className="font-sans inline-flex items-baseline gap-1 flex-wrap justify-end">
              <span className="text-[9px] sm:text-[10px] font-light text-slate-400">1</span>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0F172A]">INCH</span>
              <span className="text-[8.5px] sm:text-[9.5px] font-light text-slate-400">
                = 8 DORA (दोरा) · 16 Half DORA (दोरा)
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Live Hindi Number-to-Words Line */}
      <div
        aria-live="polite"
        className="mt-1 text-right text-[11px] sm:text-xs font-light text-slate-400 leading-snug min-h-[18px] truncate"
      >
        {liveHindiWords}
      </div>

      {/* Middle Row: Current Input Expression */}
      <div className="mb-1 mt-0.5 flex items-center justify-end min-h-[62px] sm:min-h-[72px] w-full min-w-0">
        {justEvaluated && currentExpression ? (
          <AutoFitDisplayLine
            fitKey={middleFitKey}
            baseMaxPx={32}
            smMaxPx={38}
            minPx={16}
            className="font-bold text-slate-600"
          >
            <ExpressionLine
              snapshot={currentExpression}
              includeResult={false}
              supClassName="text-[#64748B]"
            />
          </AutoFitDisplayLine>
        ) : leftParts && pendingOperator ? (
          <AutoFitDisplayLine
            fitKey={middleFitKey}
            baseMaxPx={38}
            smMaxPx={46}
            minPx={16}
            className="font-bold text-[#0F172A]"
          >
            <span className="inline-flex items-baseline gap-2">
              <MeasurementText
                parts={leftParts}
                supClassName="text-[#64748B]"
                quoteClassName="text-[#94A3B8]"
              />
              <span className="text-orange-600 font-bold">{pendingOperator}</span>
              {hasAnyInput(currentOperand) || isDoraMode ? (
                <MeasurementText
                  parts={currentParts}
                  showDoraCursor={isDoraMode}
                  supClassName="text-[#64748B]"
                  quoteClassName="text-[#94A3B8]"
                />
              ) : (
                <span className="text-slate-300">_</span>
              )}
            </span>
          </AutoFitDisplayLine>
        ) : (
          <AutoFitDisplayLine
            fitKey={middleFitKey}
            baseMaxPx={46}
            smMaxPx={54}
            minPx={18}
            className="font-bold text-[#0F172A]"
          >
            <MeasurementText
              parts={currentParts}
              showDoraCursor={isDoraMode}
              supClassName="text-[#64748B]"
              quoteClassName="text-[#94A3B8]"
            />
          </AutoFitDisplayLine>
        )}
      </div>

      {/* Bottom Row: Final Result or Error / Validation Hint */}
      <div className="pt-1 border-t border-slate-200/90 flex items-center justify-between gap-2 min-h-[62px] sm:min-h-[72px]">
        <div className="text-xs font-medium text-slate-500 shrink-0">
          {error ? (
            <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Error</span>
            </span>
          ) : hint ? (
            <span className="text-amber-700 font-medium">{hint}</span>
          ) : justEvaluated ? (
            <span className="text-teal-700 font-semibold uppercase tracking-wider text-[11px]">
              Result
            </span>
          ) : previewParts ? (
            <span className="text-slate-400 uppercase tracking-wider text-[11px]">
              Preview
            </span>
          ) : (
            <span className="text-slate-400 text-[9.5px] sm:text-[10.5px] font-light">
              {isDoraMode ? 'Tap 1–7 for DORA (दोरा)' : 'Ready'}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 flex items-center justify-end">
          {error ? (
            <span className="text-base sm:text-lg font-sans font-semibold text-red-600 text-right">
              {error}
            </span>
          ) : finalResultParts ? (
            <AutoFitDisplayLine
              fitKey={bottomFitKey}
              baseMaxPx={46}
              smMaxPx={54}
              minPx={18}
              className="font-bold text-[#0F172A]"
            >
              <MeasurementText
                parts={finalResultParts}
                supClassName="text-[#64748B]"
                quoteClassName="text-[#94A3B8]"
              />
            </AutoFitDisplayLine>
          ) : previewError ? (
            <span className="text-sm font-sans font-medium text-red-600 text-right">
              {previewError}
            </span>
          ) : previewParts ? (
            <AutoFitDisplayLine
              fitKey={bottomFitKey}
              baseMaxPx={34}
              smMaxPx={42}
              minPx={16}
              className="font-bold text-slate-500"
            >
              <span className="mr-1.5 text-slate-400">=</span>
              <MeasurementText
                parts={previewParts}
                supClassName="text-[#64748B]"
                quoteClassName="text-[#94A3B8]"
              />
            </AutoFitDisplayLine>
          ) : (
            <AutoFitDisplayLine
              fitKey={bottomFitKey}
              baseMaxPx={42}
              smMaxPx={50}
              minPx={18}
              className="font-bold text-slate-300"
            >
              0
            </AutoFitDisplayLine>
          )}
        </div>
      </div>
    </section>
  );
};
