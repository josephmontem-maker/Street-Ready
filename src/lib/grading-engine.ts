import * as XLSX from 'xlsx';
import { ExerciseConfig, GradingCheck, CheckResult, GradingResult } from '@/types/exercise';

interface CellData {
  value: number | string | null;
  formula: string | null;
}

export function parseCellReference(cellRef: string): { col: number; row: number } {
  const match = cellRef.match(/^([A-Z]+)(\d+)$/);
  if (!match) {
    throw new Error(`Invalid cell reference: ${cellRef}`);
  }

  const colStr = match[1];
  const row = parseInt(match[2], 10) - 1; // 0-indexed

  // Convert column letter to index (A=0, B=1, ..., Z=25, AA=26, etc.)
  let col = 0;
  for (let i = 0; i < colStr.length; i++) {
    col = col * 26 + (colStr.charCodeAt(i) - 'A'.charCodeAt(0) + 1);
  }
  col -= 1; // 0-indexed

  return { col, row };
}

export function getCellData(worksheet: XLSX.WorkSheet, cellRef: string): CellData {
  const cell = worksheet[cellRef];

  if (!cell) {
    return { value: null, formula: null };
  }

  return {
    value: cell.v !== undefined ? cell.v : null,
    formula: cell.f || null
  };
}

export function checkValue(
  actual: number | string | null,
  expected: number | string,
  tolerance: number = 0
): boolean {
  if (actual === null || actual === undefined) {
    return false;
  }

  // Handle string comparisons
  if (typeof expected === 'string') {
    const actualStr = String(actual).trim();
    return actualStr.toLowerCase() === expected.toLowerCase();
  }

  // Handle numeric comparisons
  const numActual = typeof actual === 'string' ? parseFloat(actual) : actual;

  if (typeof numActual !== 'number' || isNaN(numActual)) {
    return false;
  }

  if (tolerance === 0) {
    return numActual === expected;
  }

  const toleranceAmount = Math.abs(expected * tolerance);
  return Math.abs(numActual - expected) <= toleranceAmount;
}

export function checkFormulaContains(
  formula: string | null,
  pattern: string
): boolean {
  if (!formula) {
    return false;
  }

  return formula.toUpperCase().includes(pattern.toUpperCase());
}

export function gradeCheck(
  worksheet: XLSX.WorkSheet,
  check: GradingCheck
): CheckResult {
  const cellData = getCellData(worksheet, check.cell);

  if (check.type === 'value' || check.type === 'string_value') {
    const passed = checkValue(
      cellData.value,
      check.expected_value!,
      check.tolerance || 0
    );

    return {
      check_id: check.id,
      passed,
      points_earned: passed ? check.points : 0,
      points_possible: check.points,
      actual_value: cellData.value ?? 'empty',
      expected_value: check.expected_value,
      message: passed
        ? `Correct! Cell ${check.cell} = ${cellData.value}`
        : check.error_message
    };
  }

  if (check.type === 'formula_contains') {
    const passed = checkFormulaContains(cellData.formula, check.expected_pattern!);

    return {
      check_id: check.id,
      passed,
      points_earned: passed ? check.points : 0,
      points_possible: check.points,
      actual_value: cellData.formula ?? 'no formula',
      expected_value: `contains "${check.expected_pattern}"`,
      message: passed
        ? `Correct! Formula references ${check.expected_pattern}`
        : check.error_message
    };
  }

  return {
    check_id: check.id,
    passed: false,
    points_earned: 0,
    points_possible: check.points,
    message: `Unknown check type: ${check.type}`
  };
}

export function gradeExercise(
  workbook: XLSX.WorkBook,
  config: ExerciseConfig,
  sheetName?: string
): GradingResult {
  // Get the worksheet (use provided sheet name or first sheet)
  const targetSheet = sheetName || workbook.SheetNames[0];
  const worksheet = workbook.Sheets[targetSheet];

  if (!worksheet) {
    throw new Error(`Worksheet "${targetSheet}" not found`);
  }

  // Run all checks
  const checkResults: CheckResult[] = config.checks.map(check =>
    gradeCheck(worksheet, check)
  );

  // Calculate totals
  const totalScore = checkResults.reduce((sum, r) => sum + r.points_earned, 0);
  const maxScore = checkResults.reduce((sum, r) => sum + r.points_possible, 0);
  const percentage = Math.round((totalScore / maxScore) * 100);

  return {
    exercise_id: config.exercise_id,
    total_score: totalScore,
    max_score: maxScore,
    percentage,
    passed: percentage >= config.passing_score,
    check_results: checkResults,
    submitted_at: new Date().toISOString()
  };
}

export function parseExcelFile(buffer: ArrayBuffer): XLSX.WorkBook {
  return XLSX.read(buffer, { type: 'array' });
}

export function gradeSubmission(
  fileBuffer: ArrayBuffer,
  config: ExerciseConfig,
  sheetName?: string
): GradingResult {
  const workbook = parseExcelFile(fileBuffer);
  return gradeExercise(workbook, config, sheetName);
}
