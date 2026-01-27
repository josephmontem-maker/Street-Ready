import * as XLSX from 'xlsx';

interface CellStyle {
  fill?: { fgColor: { rgb: string } };
  font?: { bold?: boolean; color?: { rgb: string } };
  alignment?: { horizontal?: string; vertical?: string };
  border?: {
    top?: { style: string; color: { rgb: string } };
    bottom?: { style: string; color: { rgb: string } };
    left?: { style: string; color: { rgb: string } };
    right?: { style: string; color: { rgb: string } };
  };
  numFmt?: string;
}

export function createExercise1StarterTemplate(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  // Create worksheet data
  // Row 1: Headers
  // Row 2: Empty (spacer)
  // Row 3: Revenue ($M)
  // Row 4: Revenue Growth
  // Row 5: Empty (spacer)
  // Row 6: EBITDA Margin
  // Row 7: EBITDA ($M)

  const data = [
    ['', 'Historical (Year 0)', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
    [],
    ['Revenue ($M)', 1000.00, '', '', '', '', ''],
    ['Revenue Growth', '-', 0.08, 0.07, 0.06, 0.05, 0.04],
    [],
    ['EBITDA Margin', '-', 0.18, 0.185, 0.19, 0.195, 0.20],
    ['EBITDA ($M)', 180.00, '', '', '', '', ''],
    [],
    [],
    ['Instructions:'],
    ['1. Fill in the yellow cells with formulas'],
    ['2. Year 1 Revenue = Prior Year Revenue × (1 + Growth Rate)'],
    ['3. EBITDA = Revenue × EBITDA Margin'],
    ['4. Use cell references, not hardcoded numbers'],
    [],
    ['Color Legend:'],
    ['Blue = Historical data (given)'],
    ['Green = Assumptions (given)'],
    ['Yellow = Empty - Fill with formulas']
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);

  // Set column widths
  worksheet['!cols'] = [
    { wch: 15 },  // A - Labels
    { wch: 18 },  // B - Historical
    { wch: 12 },  // C - Year 1
    { wch: 12 },  // D - Year 2
    { wch: 12 },  // E - Year 3
    { wch: 12 },  // F - Year 4
    { wch: 12 },  // G - Year 5
  ];

  // Format numbers
  // Revenue row (row 3) - format as number with 2 decimals
  worksheet['B3'] = { v: 1000.00, t: 'n', z: '#,##0.00' };

  // Growth rates (row 4) - format as percentage
  worksheet['C4'] = { v: 0.08, t: 'n', z: '0.0%' };
  worksheet['D4'] = { v: 0.07, t: 'n', z: '0.0%' };
  worksheet['E4'] = { v: 0.06, t: 'n', z: '0.0%' };
  worksheet['F4'] = { v: 0.05, t: 'n', z: '0.0%' };
  worksheet['G4'] = { v: 0.04, t: 'n', z: '0.0%' };

  // EBITDA Margins (row 6) - format as percentage
  worksheet['C6'] = { v: 0.18, t: 'n', z: '0.0%' };
  worksheet['D6'] = { v: 0.185, t: 'n', z: '0.0%' };
  worksheet['E6'] = { v: 0.19, t: 'n', z: '0.0%' };
  worksheet['F6'] = { v: 0.195, t: 'n', z: '0.0%' };
  worksheet['G6'] = { v: 0.20, t: 'n', z: '0.0%' };

  // EBITDA historical (row 7)
  worksheet['B7'] = { v: 180.00, t: 'n', z: '#,##0.00' };

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Model');

  return workbook;
}

export function createExercise1AnswerKey(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  // Create worksheet with formulas
  const data = [
    ['', 'Historical (Year 0)', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
    [],
    ['Revenue ($M)', 1000.00, null, null, null, null, null],  // Formulas added below
    ['Revenue Growth', '-', 0.08, 0.07, 0.06, 0.05, 0.04],
    [],
    ['EBITDA Margin', '-', 0.18, 0.185, 0.19, 0.195, 0.20],
    ['EBITDA ($M)', 180.00, null, null, null, null, null],  // Formulas added below
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);

  // Set column widths
  worksheet['!cols'] = [
    { wch: 15 },
    { wch: 18 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
  ];

  // Add Revenue formulas
  worksheet['C3'] = { f: 'B3*(1+C4)', t: 'n', z: '#,##0.00' };
  worksheet['D3'] = { f: 'C3*(1+D4)', t: 'n', z: '#,##0.00' };
  worksheet['E3'] = { f: 'D3*(1+E4)', t: 'n', z: '#,##0.00' };
  worksheet['F3'] = { f: 'E3*(1+F4)', t: 'n', z: '#,##0.00' };
  worksheet['G3'] = { f: 'F3*(1+G4)', t: 'n', z: '#,##0.00' };

  // Add EBITDA formulas
  worksheet['C7'] = { f: 'C3*C6', t: 'n', z: '#,##0.00' };
  worksheet['D7'] = { f: 'D3*D6', t: 'n', z: '#,##0.00' };
  worksheet['E7'] = { f: 'E3*E6', t: 'n', z: '#,##0.00' };
  worksheet['F7'] = { f: 'F3*F6', t: 'n', z: '#,##0.00' };
  worksheet['G7'] = { f: 'G3*G6', t: 'n', z: '#,##0.00' };

  // Format historical values
  worksheet['B3'] = { v: 1000.00, t: 'n', z: '#,##0.00' };
  worksheet['B7'] = { v: 180.00, t: 'n', z: '#,##0.00' };

  // Format growth rates
  worksheet['C4'] = { v: 0.08, t: 'n', z: '0.0%' };
  worksheet['D4'] = { v: 0.07, t: 'n', z: '0.0%' };
  worksheet['E4'] = { v: 0.06, t: 'n', z: '0.0%' };
  worksheet['F4'] = { v: 0.05, t: 'n', z: '0.0%' };
  worksheet['G4'] = { v: 0.04, t: 'n', z: '0.0%' };

  // Format EBITDA margins
  worksheet['C6'] = { v: 0.18, t: 'n', z: '0.0%' };
  worksheet['D6'] = { v: 0.185, t: 'n', z: '0.0%' };
  worksheet['E6'] = { v: 0.19, t: 'n', z: '0.0%' };
  worksheet['F6'] = { v: 0.195, t: 'n', z: '0.0%' };
  worksheet['G6'] = { v: 0.20, t: 'n', z: '0.0%' };

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Model');

  return workbook;
}

export function workbookToBuffer(workbook: XLSX.WorkBook): Uint8Array {
  return XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
}

export function workbookToBase64(workbook: XLSX.WorkBook): string {
  return XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });
}
