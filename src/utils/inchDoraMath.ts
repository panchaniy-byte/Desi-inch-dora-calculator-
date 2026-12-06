export type Operator = '+' | '-' | '×' | '÷';

export interface MeasurementParts {
  negative: boolean;
  inches: number;
  dora: number; // 0..7
  halfDora: boolean;
}

export interface OperandState {
  negative: boolean;
  inches: string; // '' when untouched, '0'..'999999' when entered
  dora: string; // '' or '1'..'7'
  halfDora: boolean;
  mode: 'inch' | 'dora';
}

export interface ExpressionSnapshot {
  left: MeasurementParts;
  operator: Operator;
  right: MeasurementParts;
  result?: MeasurementParts;
}

export interface CalculatorState {
  currentOperand: OperandState;
  leftOperand: OperandState | null;
  pendingOperator: Operator | null;
  lastResultUnits: number | null;
  lastOperator: Operator | null;
  lastRightUnits: number | null;
  justEvaluated: boolean;
  currentExpression: ExpressionSnapshot | null;
  previousExpression: ExpressionSnapshot | null;
  error: string | null;
  hint: string | null;
  lastEvaluationId: number;
}

export const UNITS_PER_INCH = 16;
export const UNITS_PER_DORA = 2;
export const UNITS_PER_HALF_DORA = 1;

const SUPERSCRIPT_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷'];

export function createEmptyOperand(inches = ''): OperandState {
  return {
    negative: false,
    inches,
    dora: '',
    halfDora: false,
    mode: 'inch',
  };
}

export function createInitialCalculatorState(): CalculatorState {
  return {
    currentOperand: createEmptyOperand(),
    leftOperand: null,
    pendingOperator: null,
    lastResultUnits: null,
    lastOperator: null,
    lastRightUnits: null,
    justEvaluated: false,
    currentExpression: null,
    previousExpression: null,
    error: null,
    hint: null,
    lastEvaluationId: 0,
  };
}

export function hasAnyInput(op: OperandState): boolean {
  return op.inches !== '' || op.dora !== '' || op.halfDora;
}

export function symmetricRound(value: number): number {
  if (value === 0 || Object.is(value, -0)) return 0;
  return value < 0 ? -Math.round(Math.abs(value)) : Math.round(value);
}

export function operandToUnits(op: OperandState): number {
  const inchesVal = parseInt(op.inches || '0', 10);
  const doraVal = op.dora ? parseInt(op.dora, 10) : 0;
  const halfVal = op.halfDora ? 1 : 0;
  const absUnits = inchesVal * UNITS_PER_INCH + doraVal * UNITS_PER_DORA + halfVal;
  if (absUnits === 0) return 0;
  return op.negative ? -absUnits : absUnits;
}

export function unitsToParts(units: number): MeasurementParts {
  const rounded = symmetricRound(units);
  if (rounded === 0) {
    return { negative: false, inches: 0, dora: 0, halfDora: false };
  }
  const negative = rounded < 0;
  const absUnits = Math.abs(rounded);
  const inches = Math.floor(absUnits / UNITS_PER_INCH);
  const remaining = absUnits % UNITS_PER_INCH;
  const dora = Math.floor(remaining / UNITS_PER_DORA);
  const halfDora = remaining % UNITS_PER_DORA === 1;

  return {
    negative,
    inches,
    dora,
    halfDora,
  };
}

export function operandToParts(op: OperandState): MeasurementParts {
  const inchesVal = parseInt(op.inches || '0', 10);
  const doraVal = op.dora ? parseInt(op.dora, 10) : 0;
  const isZero = inchesVal === 0 && doraVal === 0 && !op.halfDora;
  return {
    negative: op.negative && !isZero,
    inches: inchesVal,
    dora: doraVal,
    halfDora: op.halfDora,
  };
}

export function unitsToOperand(units: number): OperandState {
  const parts = unitsToParts(units);
  return {
    negative: parts.negative,
    inches: String(parts.inches),
    dora: parts.dora > 0 ? String(parts.dora) : '',
    halfDora: parts.halfDora,
    mode: 'inch',
  };
}

export function partsToPlainText(parts: MeasurementParts): string {
  const sign = parts.negative ? '-' : '';
  const inchStr = String(parts.inches);
  const doraStr = parts.dora > 0 ? SUPERSCRIPT_DIGITS[parts.dora] ?? '' : '';
  const halfStr = parts.halfDora ? '"' : '';
  return `${sign}${inchStr}${doraStr}${halfStr}`;
}

export function partsToVerboseLabel(parts: MeasurementParts): string {
  const sign = parts.negative ? 'Minus ' : '';
  const segments: string[] = [];
  if (parts.inches > 0 || (parts.dora === 0 && !parts.halfDora)) {
    segments.push(`${parts.inches} Inch`);
  }
  if (parts.dora > 0) {
    segments.push(`${parts.dora} DORA (दोरा)`);
  }
  if (parts.halfDora) {
    segments.push('Half DORA (दोरा)');
  }
  return `${sign}${segments.join(' ')}`;
}

export function calculateUnits(
  aUnits: number,
  operator: Operator,
  bUnits: number
): { units: number; error: null } | { units: null; error: string } {
  switch (operator) {
    case '+':
      return { units: aUnits + bUnits, error: null };
    case '-':
      return { units: aUnits - bUnits, error: null };
    case '×':
      return { units: symmetricRound((aUnits * bUnits) / UNITS_PER_INCH), error: null };
    case '÷':
      if (bUnits === 0) {
        return { units: null, error: 'Cannot divide by zero' };
      }
      return { units: symmetricRound((aUnits * UNITS_PER_INCH) / bUnits), error: null };
  }
}

export function handleDigitInput(state: CalculatorState, digit: string): CalculatorState {
  if (!/^[0-9]$/.test(digit)) return state;

  // Starting a brand-new calculation after '=' preserves previousExpression
  if (state.justEvaluated || state.error) {
    const preservedPrev =
      state.currentExpression && state.currentExpression.result
        ? state.currentExpression
        : state.previousExpression;

    return {
      ...createInitialCalculatorState(),
      previousExpression: preservedPrev,
      currentOperand: createEmptyOperand(digit),
      lastEvaluationId: state.lastEvaluationId,
    };
  }

  const op = state.currentOperand;

  if (op.halfDora) {
    return {
      ...state,
      hint: 'Half DORA (दोरा) (") is already set. Tap an operator or ⌫.',
    };
  }

  if (op.mode === 'dora') {
    if (op.dora !== '') {
      return {
        ...state,
        hint: 'DORA (दोरा) already entered. Tap " or an operator.',
      };
    }
    if (digit >= '1' && digit <= '7') {
      return {
        ...state,
        currentOperand: {
          ...op,
          inches: op.inches || '0',
          dora: digit,
          mode: 'inch',
        },
        hint: null,
      };
    }
    return {
      ...state,
      hint: 'DORA (दोरा) value must be between 1 and 7.',
    };
  }

  // Inch mode
  if (op.dora !== '') {
    return {
      ...state,
      hint: 'DORA (दोरा) already entered. Tap " or an operator.',
    };
  }

  const nextInches =
    op.inches === '' || op.inches === '0'
      ? digit
      : op.inches.length < 6
        ? op.inches + digit
        : op.inches;

  return {
    ...state,
    currentOperand: {
      ...op,
      inches: nextInches,
    },
    hint: op.inches.length >= 6 && op.inches !== '0' ? 'Maximum 6 inch digits' : null,
  };
}

export function handleDoraInput(state: CalculatorState): CalculatorState {
  if (state.justEvaluated || state.error) {
    const preservedPrev =
      state.currentExpression && state.currentExpression.result
        ? state.currentExpression
        : state.previousExpression;

    return {
      ...createInitialCalculatorState(),
      previousExpression: preservedPrev,
      currentOperand: {
        negative: false,
        inches: '0',
        dora: '',
        halfDora: false,
        mode: 'dora',
      },
      lastEvaluationId: state.lastEvaluationId,
    };
  }

  const op = state.currentOperand;

  if (op.halfDora) {
    return {
      ...state,
      hint: 'Remove " with ⌫ before entering DORA (दोरा).',
    };
  }

  if (op.dora !== '') {
    return {
      ...state,
      hint: 'DORA (दोरा) already entered. Press ⌫ to change.',
    };
  }

  if (op.mode === 'dora') {
    return {
      ...state,
      currentOperand: {
        ...op,
        mode: 'inch',
      },
      hint: null,
    };
  }

  return {
    ...state,
    currentOperand: {
      ...op,
      inches: op.inches || '0',
      mode: 'dora',
    },
    hint: null,
  };
}

export function handleHalfDoraInput(state: CalculatorState): CalculatorState {
  if (state.justEvaluated || state.error) {
    const preservedPrev =
      state.currentExpression && state.currentExpression.result
        ? state.currentExpression
        : state.previousExpression;

    return {
      ...createInitialCalculatorState(),
      previousExpression: preservedPrev,
      currentOperand: {
        negative: false,
        inches: '0',
        dora: '',
        halfDora: true,
        mode: 'inch',
      },
      lastEvaluationId: state.lastEvaluationId,
    };
  }

  const op = state.currentOperand;
  if (op.halfDora) {
    return {
      ...state,
      hint: 'Half DORA (दोरा) (") already added.',
    };
  }

  return {
    ...state,
    currentOperand: {
      ...op,
      inches: op.inches || '0',
      halfDora: true,
      mode: 'inch',
    },
    hint: null,
  };
}

export function handleBackspace(state: CalculatorState): CalculatorState {
  if (state.error) {
    return {
      ...state,
      error: null,
      hint: null,
      currentOperand: createEmptyOperand(),
    };
  }

  if (state.justEvaluated) {
    const preservedPrev =
      state.currentExpression && state.currentExpression.result
        ? state.currentExpression
        : state.previousExpression;
    return {
      ...createInitialCalculatorState(),
      previousExpression: preservedPrev,
      lastEvaluationId: state.lastEvaluationId,
    };
  }

  const op = state.currentOperand;

  if (op.halfDora) {
    return {
      ...state,
      currentOperand: {
        ...op,
        halfDora: false,
      },
      hint: null,
    };
  }

  if (op.dora !== '') {
    return {
      ...state,
      currentOperand: {
        ...op,
        dora: '',
        mode: 'dora',
      },
      hint: null,
    };
  }

  if (op.mode === 'dora') {
    return {
      ...state,
      currentOperand: {
        ...op,
        mode: 'inch',
      },
      hint: null,
    };
  }

  if (op.inches.length > 1) {
    return {
      ...state,
      currentOperand: {
        ...op,
        inches: op.inches.slice(0, -1),
      },
      hint: null,
    };
  }

  if (op.inches.length === 1) {
    return {
      ...state,
      currentOperand: createEmptyOperand(),
      hint: null,
    };
  }

  // Current operand is empty: if there is a pending operator, step back to editing leftOperand
  if (state.leftOperand !== null && state.pendingOperator !== null) {
    return {
      ...state,
      currentOperand: state.leftOperand,
      leftOperand: null,
      pendingOperator: null,
      hint: null,
    };
  }

  return state;
}

export function handleAllClear(state?: CalculatorState): CalculatorState {
  return {
    ...createInitialCalculatorState(),
    lastEvaluationId: state?.lastEvaluationId ?? 0,
  };
}

export function handleOperatorInput(state: CalculatorState, operator: Operator): CalculatorState {
  if (state.error) {
    return {
      ...createInitialCalculatorState(),
      previousExpression: state.previousExpression,
      hint: null,
      lastEvaluationId: state.lastEvaluationId,
    };
  }

  // Continuous calculation from previous evaluated result
  if (state.justEvaluated && state.lastResultUnits !== null) {
    const preservedPrev =
      state.currentExpression && state.currentExpression.result
        ? state.currentExpression
        : state.previousExpression;

    return {
      ...state,
      leftOperand: unitsToOperand(state.lastResultUnits),
      pendingOperator: operator,
      currentOperand: createEmptyOperand(),
      justEvaluated: false,
      currentExpression: null,
      previousExpression: preservedPrev,
      hint: null,
    };
  }

  // Chained binary calculation: e.g. 2 + 3 ×
  if (state.leftOperand !== null && state.pendingOperator !== null) {
    if (!hasAnyInput(state.currentOperand)) {
      return {
        ...state,
        pendingOperator: operator,
        hint: null,
      };
    }

    const leftUnits = operandToUnits(state.leftOperand);
    const rightUnits = operandToUnits(state.currentOperand);
    const calc = calculateUnits(leftUnits, state.pendingOperator, rightUnits);

    if (calc.error !== null) {
      return {
        ...state,
        error: calc.error,
        hint: null,
      };
    }

    const intermediateParts = unitsToParts(calc.units);
    const prevSnapshot: ExpressionSnapshot = {
      left: operandToParts(state.leftOperand),
      operator: state.pendingOperator,
      right: operandToParts(state.currentOperand),
      result: intermediateParts,
    };

    return {
      ...state,
      leftOperand: unitsToOperand(calc.units),
      pendingOperator: operator,
      currentOperand: createEmptyOperand(),
      lastResultUnits: calc.units,
      previousExpression: prevSnapshot,
      currentExpression: null,
      justEvaluated: false,
      hint: null,
    };
  }

  // First operator entry
  const leftOp = hasAnyInput(state.currentOperand)
    ? state.currentOperand
    : createEmptyOperand('0');

  return {
    ...state,
    leftOperand: leftOp,
    pendingOperator: operator,
    currentOperand: createEmptyOperand(),
    justEvaluated: false,
    hint: null,
  };
}

export function handleEqualsInput(state: CalculatorState): CalculatorState {
  if (state.error) return state;

  // Case 1: Active binary operation A <op> B
  if (state.leftOperand !== null && state.pendingOperator !== null) {
    if (!hasAnyInput(state.currentOperand)) {
      return {
        ...state,
        hint: 'Enter second measurement before =',
      };
    }

    const leftUnits = operandToUnits(state.leftOperand);
    const rightUnits = operandToUnits(state.currentOperand);
    const calc = calculateUnits(leftUnits, state.pendingOperator, rightUnits);

    if (calc.error !== null) {
      return {
        ...state,
        error: calc.error,
        hint: null,
      };
    }

    const resultParts = unitsToParts(calc.units);
    const snapshot: ExpressionSnapshot = {
      left: operandToParts(state.leftOperand),
      operator: state.pendingOperator,
      right: operandToParts(state.currentOperand),
      result: resultParts,
    };

    return {
      ...state,
      currentOperand: unitsToOperand(calc.units),
      leftOperand: null,
      pendingOperator: null,
      lastResultUnits: calc.units,
      lastOperator: state.pendingOperator,
      lastRightUnits: rightUnits,
      justEvaluated: true,
      previousExpression: state.currentExpression ?? state.previousExpression,
      currentExpression: snapshot,
      error: null,
      hint: null,
      lastEvaluationId: state.lastEvaluationId + 1,
    };
  }

  // Case 2: Pressing '=' repeatedly repeats last operation
  if (state.justEvaluated && state.lastResultUnits !== null && state.lastOperator !== null && state.lastRightUnits !== null) {
    const calc = calculateUnits(state.lastResultUnits, state.lastOperator, state.lastRightUnits);
    if (calc.error !== null) {
      return {
        ...state,
        error: calc.error,
        hint: null,
      };
    }

    const resultParts = unitsToParts(calc.units);
    const snapshot: ExpressionSnapshot = {
      left: unitsToParts(state.lastResultUnits),
      operator: state.lastOperator,
      right: unitsToParts(state.lastRightUnits),
      result: resultParts,
    };

    return {
      ...state,
      currentOperand: unitsToOperand(calc.units),
      lastResultUnits: calc.units,
      previousExpression: state.currentExpression ?? state.previousExpression,
      currentExpression: snapshot,
      error: null,
      hint: null,
      lastEvaluationId: state.lastEvaluationId + 1,
    };
  }

  // Case 3: Single measurement normalization
  if (hasAnyInput(state.currentOperand)) {
    const units = operandToUnits(state.currentOperand);
    return {
      ...state,
      currentOperand: unitsToOperand(units),
      lastResultUnits: units,
      justEvaluated: true,
      hint: null,
    };
  }

  return state;
}
