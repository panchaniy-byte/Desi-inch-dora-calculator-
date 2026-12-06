import React from 'react';
import { Delete } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import type { Operator } from '../utils/inchDoraMath';

interface CalculatorKeypadProps {
  isDoraMode: boolean;
  activeOperator: Operator | null;
  onDigit: (digit: string) => void;
  onOperator: (op: Operator) => void;
  onDora: () => void;
  onHalfDora: () => void;
  onAllClear: () => void;
  onBackspace: () => void;
  onEquals: () => void;
}

const TRANSITION = { duration: 0.16, ease: [0.16, 1, 0.3, 1] as const };

export const CalculatorKeypad: React.FC<CalculatorKeypadProps> = ({
  isDoraMode,
  activeOperator,
  onDigit,
  onOperator,
  onDora,
  onHalfDora,
  onAllClear,
  onBackspace,
  onEquals,
}) => {
  const numBtnClass =
    'min-h-[56px] sm:min-h-[64px] rounded-2xl bg-[#FFFFFF] hover:bg-[#F8FAFC] active:bg-[#EEF2F6] active:scale-[0.96] text-[#1E293B] border border-[#DCE3EA] shadow-[0_2px_6px_rgba(15,23,42,0.06)] font-digital text-2xl sm:text-[26px] font-normal flex items-center justify-center transition-colors duration-100 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';

  const opBtnBase =
    'min-h-[56px] sm:min-h-[64px] rounded-2xl font-digital text-2xl sm:text-[26px] font-medium flex items-center justify-center transition-all duration-100 select-none touch-manipulation active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400';

  const getOperatorClass = (op: Operator) => {
    const isSelected = activeOperator === op;
    return isSelected
      ? `${opBtnBase} bg-[#F97316] text-white border border-[#EA580C] shadow-[0_0_0_2px_rgba(249,115,22,0.28),0_4px_12px_rgba(249,115,22,0.25)]`
      : `${opBtnBase} bg-[#FFF1E6] hover:bg-[#FFE4CC] active:bg-[#FED7AA] text-[#C2410C] border border-[#FDBA74] shadow-[0_2px_6px_rgba(234,88,12,0.08)]`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="group"
        aria-label="Calculator Keypad"
        className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full"
      >
        {/* Row 1: 1 | 2 | 3 | + */}
        <button type="button" onClick={() => onDigit('1')} className={numBtnClass}>
          1
        </button>
        <button type="button" onClick={() => onDigit('2')} className={numBtnClass}>
          2
        </button>
        <button type="button" onClick={() => onDigit('3')} className={numBtnClass}>
          3
        </button>
        <button
          type="button"
          onClick={() => onOperator('+')}
          className={getOperatorClass('+')}
          aria-label="Add"
        >
          +
        </button>

        {/* Row 2: 4 | 5 | 6 | - */}
        <button type="button" onClick={() => onDigit('4')} className={numBtnClass}>
          4
        </button>
        <button type="button" onClick={() => onDigit('5')} className={numBtnClass}>
          5
        </button>
        <button type="button" onClick={() => onDigit('6')} className={numBtnClass}>
          6
        </button>
        <button
          type="button"
          onClick={() => onOperator('-')}
          className={getOperatorClass('-')}
          aria-label="Subtract"
        >
          −
        </button>

        {/* Row 3: 7 | [8 | 9 hidden in place in DORA mode] | × */}
        <button type="button" onClick={() => onDigit('7')} className={numBtnClass}>
          7
        </button>

        <motion.button
          type="button"
          onClick={() => onDigit('8')}
          disabled={isDoraMode}
          tabIndex={isDoraMode ? -1 : 0}
          aria-hidden={isDoraMode}
          initial={false}
          animate={{ opacity: isDoraMode ? 0 : 1, scale: isDoraMode ? 0.9 : 1 }}
          transition={TRANSITION}
          className={`${numBtnClass} ${isDoraMode ? 'pointer-events-none' : ''}`}
        >
          8
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onDigit('9')}
          disabled={isDoraMode}
          tabIndex={isDoraMode ? -1 : 0}
          aria-hidden={isDoraMode}
          initial={false}
          animate={{ opacity: isDoraMode ? 0 : 1, scale: isDoraMode ? 0.9 : 1 }}
          transition={TRANSITION}
          className={`${numBtnClass} ${isDoraMode ? 'pointer-events-none' : ''}`}
        >
          9
        </motion.button>

        <button
          type="button"
          onClick={() => onOperator('×')}
          className={getOperatorClass('×')}
          aria-label="Multiply"
        >
          ×
        </button>

        {/* Row 4: " (आधा दोरा) | 0 | DORA | ÷ */}
        <button
          type="button"
          onClick={onHalfDora}
          aria-label="Half Dora (आधा दोरा)"
          className="min-h-[56px] sm:min-h-[64px] rounded-2xl bg-[#F0FDFA] hover:bg-[#CCFBF1]/70 active:bg-[#CCFBF1] active:scale-[0.96] text-[#64748B] border border-[#99F6E4] shadow-[0_2px_6px_rgba(13,148,136,0.08)] flex flex-col items-center justify-center leading-none px-1 transition-all duration-100 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <span className="font-digital text-sm sm:text-base font-light text-[#64748B]/80 leading-none">
            "
          </span>
          <span className="text-[8px] sm:text-[9px] font-light text-[#64748B]/80 mt-0.5 leading-none whitespace-nowrap">
            (आधा दोरा)
          </span>
        </button>

        <button type="button" onClick={() => onDigit('0')} className={numBtnClass}>
          0
        </button>

        <button
          type="button"
          onClick={onDora}
          aria-pressed={isDoraMode}
          aria-label="DORA (दोरा) input mode"
          className={`min-h-[56px] sm:min-h-[64px] rounded-2xl flex flex-col items-center justify-center leading-none px-1 transition-all duration-150 select-none touch-manipulation active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
            isDoraMode
              ? 'bg-[#0D9488] text-white border border-[#0F766E] shadow-[0_0_0_2px_rgba(20,184,166,0.3),0_4px_12px_rgba(13,148,136,0.22)]'
              : 'bg-[#E6F7F5] hover:bg-[#CCFBF1] active:bg-[#99F6E4]/60 text-[#64748B] border border-[#5EEAD4] shadow-[0_2px_6px_rgba(13,148,136,0.09)]'
          }`}
        >
          <span
            className={`text-[10px] sm:text-[11px] font-light tracking-wide leading-none ${
              isDoraMode ? 'text-white/90' : 'text-[#0F766E]/70'
            }`}
          >
            DORA
          </span>
          <span
            className={`text-[8px] sm:text-[9px] font-light mt-0.5 leading-none whitespace-nowrap ${
              isDoraMode ? 'text-teal-50/85' : 'text-[#64748B]/80'
            }`}
          >
            (दोरा)
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOperator('÷')}
          className={getOperatorClass('÷')}
          aria-label="Divide"
        >
          ÷
        </button>

        {/* Row 5: AC | ⌫ | = */}
        <button
          type="button"
          onClick={onAllClear}
          aria-label="All Clear"
          className="min-h-[56px] sm:min-h-[64px] rounded-2xl bg-[#E9EEF3] hover:bg-[#DFE6EE] active:bg-[#D2DCE7] active:scale-[0.96] text-[#334155] border border-[#CBD5E1] shadow-[0_2px_6px_rgba(15,23,42,0.05)] text-lg sm:text-xl font-bold tracking-wide flex items-center justify-center transition-all duration-100 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          AC
        </button>

        <button
          type="button"
          onClick={onBackspace}
          aria-label="Backspace"
          className="min-h-[56px] sm:min-h-[64px] rounded-2xl bg-[#E9EEF3] hover:bg-[#DFE6EE] active:bg-[#D2DCE7] active:scale-[0.96] text-[#334155] border border-[#CBD5E1] shadow-[0_2px_6px_rgba(15,23,42,0.05)] flex items-center justify-center transition-all duration-100 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          <Delete className="w-6 h-6 text-[#334155]" />
        </button>

        <button
          type="button"
          onClick={onEquals}
          aria-label="Equals"
          className="col-span-2 min-h-[56px] sm:min-h-[64px] rounded-2xl bg-[#F97316] hover:bg-[#FB923C] active:bg-[#EA580C] active:scale-[0.97] text-white border border-[#EA580C]/40 shadow-[0_4px_12px_rgba(249,115,22,0.28)] font-digital text-3xl font-medium flex items-center justify-center transition-all duration-100 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
        >
          =
        </button>
      </div>
    </MotionConfig>
  );
};
