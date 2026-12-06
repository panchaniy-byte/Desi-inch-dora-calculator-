import React from 'react';
import {
  type ExpressionSnapshot,
  type MeasurementParts,
  partsToVerboseLabel,
} from '../utils/inchDoraMath';

interface MeasurementTextProps {
  parts: MeasurementParts;
  showDoraCursor?: boolean;
  className?: string;
  supClassName?: string;
  quoteClassName?: string;
}

export const MeasurementText: React.FC<MeasurementTextProps> = ({
  parts,
  showDoraCursor = false,
  className = '',
  supClassName = 'text-[#64748B]',
  quoteClassName = 'text-[#94A3B8]',
}) => {
  return (
    <span
      className={`inline-flex items-baseline tabular-nums tracking-tight ${className}`}
      aria-label={partsToVerboseLabel(parts)}
    >
      {parts.negative && <span className="mr-0.5">−</span>}
      <span>{parts.inches}</span>
      {parts.dora > 0 && (
        <sup
          className={`text-[0.44em] font-light leading-none -top-[0.48em] relative ml-[0.04em] ${supClassName}`}
        >
          {parts.dora}
        </sup>
      )}
      {showDoraCursor && parts.dora === 0 && (
        <sup
          className={`text-[0.44em] font-light leading-none -top-[0.48em] relative ml-[0.06em] px-1 rounded bg-teal-600/10 text-[#64748B] border border-teal-600/30 ${supClassName}`}
          aria-label="Enter DORA (दोरा) 1 to 7"
        >
          ?
        </sup>
      )}
      {parts.halfDora && (
        <span className={`ml-[0.03em] text-[0.62em] font-light align-top ${quoteClassName}`}>
          "
        </span>
      )}
    </span>
  );
};

interface ExpressionLineProps {
  snapshot: ExpressionSnapshot;
  includeResult?: boolean;
  className?: string;
  supClassName?: string;
  quoteClassName?: string;
}

export const ExpressionLine: React.FC<ExpressionLineProps> = ({
  snapshot,
  includeResult = true,
  className = '',
  supClassName = 'text-[#64748B]',
  quoteClassName = 'text-[#94A3B8]',
}) => {
  return (
    <span className={`inline-flex flex-wrap items-baseline justify-end gap-x-1.5 ${className}`}>
      <MeasurementText
        parts={snapshot.left}
        supClassName={supClassName}
        quoteClassName={quoteClassName}
      />
      <span className="font-semibold text-orange-600">{snapshot.operator}</span>
      <MeasurementText
        parts={snapshot.right}
        supClassName={supClassName}
        quoteClassName={quoteClassName}
      />
      <span className="font-semibold text-slate-400">=</span>
      {includeResult && snapshot.result && (
        <MeasurementText
          parts={snapshot.result}
          className="font-medium"
          supClassName={supClassName}
          quoteClassName={quoteClassName}
        />
      )}
    </span>
  );
};
