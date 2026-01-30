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

// Exercise 2: Excel Basics - SUM & AVERAGE
export function createExcelBasicsTemplate(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  const data = [
    ['', 'Q1', 'Q2', 'Q3', 'Q4', 'Annual Total'],
    [],
    ['Product A', 10000, 11000, 12000, 13000, ''],
    ['Product B', 12000, 13000, 15000, 16000, ''],
    ['Product C', 14000, 16000, 18000, 20000, ''],
    ['Product D', 9000, 12000, 16000, 23000, ''],
    [],
    ['Total Sales', '', '', '', '', ''],
    ['Average', '', '', '', '', ''],
    [],
    [],
    ['Instructions:'],
    ['1. Calculate Total Sales for each quarter using SUM'],
    ['2. Calculate Annual Total for each product using SUM'],
    ['3. Calculate Average sales per product for each quarter using AVERAGE'],
    ['4. Calculate the Grand Total in cell F8'],
    [],
    ['Color Legend:'],
    ['Blue = Given data'],
    ['Yellow = Fill with formulas']
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);

  worksheet['!cols'] = [
    { wch: 15 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 14 },
  ];

  // Format numbers
  const numberCells = ['B3', 'C3', 'D3', 'E3', 'B4', 'C4', 'D4', 'E4', 'B5', 'C5', 'D5', 'E5', 'B6', 'C6', 'D6', 'E6'];
  numberCells.forEach(cell => {
    const val = worksheet[cell]?.v;
    if (val !== undefined) {
      worksheet[cell] = { v: val, t: 'n', z: '#,##0' };
    }
  });

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sales Data');

  return workbook;
}

// Exercise 3: VLOOKUP & Data Analysis
export function createVLOOKUPTemplate(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  const data = [
    ['Employee Database', '', '', '', '', '', 'Lookup Results', '', ''],
    ['Emp ID', 'Name', 'Department', 'Salary', '', '', 'Emp ID', 'Department', 'Salary'],
    [1001, 'John Smith', 'Engineering', 85000, '', '', 1001, '', ''],
    [1002, 'Sarah Johnson', 'Sales', 68000, '', '', 1003, '', ''],
    [1003, 'Mike Brown', 'Marketing', 72000, '', '', 1005, '', ''],
    [1004, 'Emily Davis', 'Engineering', 91000, '', '', '', '', ''],
    [1005, 'Chris Wilson', 'Finance', 95000, '', '', 'Total Salary', '', ''],
    [1006, 'Lisa Anderson', 'HR', 62000, '', '', 'Avg Salary', '', ''],
    [],
    [],
    ['Instructions:'],
    ['1. Use VLOOKUP to find each employee\'s Department based on Emp ID (column H)'],
    ['2. Use VLOOKUP to find each employee\'s Salary based on Emp ID (column I)'],
    ['3. Calculate Total Salary for the selected employees (I7)'],
    ['4. Calculate Average Salary for the selected employees (I8)'],
    [],
    ['VLOOKUP Syntax: =VLOOKUP(lookup_value, table_array, col_index_num, FALSE)'],
    ['- lookup_value: The Emp ID to search for (e.g., G3)'],
    ['- table_array: The database range $A$3:$D$8 (use $ for absolute reference)'],
    ['- col_index_num: Column number (Department=3, Salary=4)'],
    ['- FALSE: Exact match'],
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);

  worksheet['!cols'] = [
    { wch: 10 },
    { wch: 16 },
    { wch: 12 },
    { wch: 10 },
    { wch: 3 },
    { wch: 3 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
  ];

  // Format salary numbers
  worksheet['D3'] = { v: 85000, t: 'n', z: '$#,##0' };
  worksheet['D4'] = { v: 68000, t: 'n', z: '$#,##0' };
  worksheet['D5'] = { v: 72000, t: 'n', z: '$#,##0' };
  worksheet['D6'] = { v: 91000, t: 'n', z: '$#,##0' };
  worksheet['D7'] = { v: 95000, t: 'n', z: '$#,##0' };
  worksheet['D8'] = { v: 62000, t: 'n', z: '$#,##0' };

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Employee Data');

  return workbook;
}

// Exercise 4: Income Statement Analysis
export function createIncomeStatementTemplate(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  // Row layout to match config cell references:
  // Row 1: Header
  // Row 2: blank
  // Row 3: blank
  // Row 4: Revenue
  // Row 5: COGS
  // Row 6: Gross Profit (to fill)
  // Row 7: Gross Margin % (to fill)
  // Row 8: blank
  // Row 9: SG&A
  // Row 10: R&D
  // Row 11: Operating Income (to fill)
  // Row 12: Operating Margin % (to fill)
  // Row 13: Interest Expense
  // Row 14: Pre-Tax Income (to fill)
  // Row 15: Tax Rate
  // Row 16: Net Income (to fill)

  const data = [
    ['Income Statement', 'Year 1', 'Year 2', 'Year 3'],
    [],
    [],
    ['Revenue', 1500000, 1600000, 2000000],
    ['Cost of Goods Sold (COGS)', 900000, 900000, 1160000],
    ['Gross Profit', '', '', ''],
    ['Gross Margin %', '', '', ''],
    [],
    ['SG&A', 200000, 210000, 230000],
    ['R&D', 100000, 110000, 120000],
    ['Operating Income', '', '', ''],
    ['Operating Margin %', '', '', ''],
    ['Interest Expense', 0, 7000, 10000],
    ['Pre-Tax Income', '', '', ''],
    ['Tax Rate', 0.30, 0.30, 0.30],
    ['Net Income', '', '', ''],
    [],
    [],
    ['Instructions:'],
    ['1. Calculate Gross Profit = Revenue - COGS (row 4 - row 5)'],
    ['2. Calculate Gross Margin % = Gross Profit / Revenue'],
    ['3. Calculate Operating Income = Gross Profit - SG&A - R&D'],
    ['4. Calculate Operating Margin % = Operating Income / Revenue'],
    ['5. Calculate Pre-Tax Income = Operating Income - Interest Expense'],
    ['6. Calculate Net Income = Pre-Tax Income × (1 - Tax Rate)'],
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);

  worksheet['!cols'] = [
    { wch: 28 },
    { wch: 14 },
    { wch: 14 },
    { wch: 14 },
  ];

  // Format currency
  worksheet['B4'] = { v: 1500000, t: 'n', z: '$#,##0' };
  worksheet['C4'] = { v: 1600000, t: 'n', z: '$#,##0' };
  worksheet['D4'] = { v: 2000000, t: 'n', z: '$#,##0' };
  worksheet['B5'] = { v: 900000, t: 'n', z: '$#,##0' };
  worksheet['C5'] = { v: 900000, t: 'n', z: '$#,##0' };
  worksheet['D5'] = { v: 1160000, t: 'n', z: '$#,##0' };
  worksheet['B9'] = { v: 200000, t: 'n', z: '$#,##0' };
  worksheet['C9'] = { v: 210000, t: 'n', z: '$#,##0' };
  worksheet['D9'] = { v: 230000, t: 'n', z: '$#,##0' };
  worksheet['B10'] = { v: 100000, t: 'n', z: '$#,##0' };
  worksheet['C10'] = { v: 110000, t: 'n', z: '$#,##0' };
  worksheet['D10'] = { v: 120000, t: 'n', z: '$#,##0' };
  worksheet['B13'] = { v: 0, t: 'n', z: '$#,##0' };
  worksheet['C13'] = { v: 7000, t: 'n', z: '$#,##0' };
  worksheet['D13'] = { v: 10000, t: 'n', z: '$#,##0' };

  // Format tax rate as percentage
  worksheet['B15'] = { v: 0.30, t: 'n', z: '0%' };
  worksheet['C15'] = { v: 0.30, t: 'n', z: '0%' };
  worksheet['D15'] = { v: 0.30, t: 'n', z: '0%' };

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Income Statement');

  return workbook;
}

// Exercise 5: IF Statements & Conditional Logic
export function createIfConditionalTemplate(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  const data = [
    ['Student Grades Analysis', '', '', '', ''],
    ['Student', 'Name', 'Score (%)', 'Pass/Fail', 'Grade'],
    [1, 'Alice Johnson', 85, '', ''],
    [2, 'Bob Smith', 65, '', ''],
    [3, 'Carol Williams', 92, '', ''],
    [4, 'David Brown', 70, '', ''],
    [5, 'Emma Davis', 58, '', ''],
    [],
    ['Total Pass:', '', '', '', ''],
    ['Total Fail:', '', '', '', ''],
    [],
    [],
    ['Instructions:'],
    ['1. In column D, use IF to determine Pass/Fail'],
    ['   - "Pass" if Score >= 70, otherwise "Fail"'],
    ['2. In column E, use nested IF statements to assign letter grades:'],
    ['   - A: 90 and above'],
    ['   - B: 80-89'],
    ['   - C: 70-79'],
    ['   - D: 60-69'],
    ['   - F: Below 60'],
    ['3. Use COUNTIF to count total Pass and Fail in cells D9 and D10'],
    [],
    ['Grading Scale:'],
    ['A = 90+  |  B = 80-89  |  C = 70-79  |  D = 60-69  |  F = <60'],
    [],
    ['Passing threshold: 70%'],
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);

  worksheet['!cols'] = [
    { wch: 12 },
    { wch: 18 },
    { wch: 12 },
    { wch: 10 },
    { wch: 8 },
  ];

  // Format scores as numbers
  worksheet['C3'] = { v: 85, t: 'n', z: '0' };
  worksheet['C4'] = { v: 65, t: 'n', z: '0' };
  worksheet['C5'] = { v: 92, t: 'n', z: '0' };
  worksheet['C6'] = { v: 70, t: 'n', z: '0' };
  worksheet['C7'] = { v: 58, t: 'n', z: '0' };

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Grades');

  return workbook;
}

// Template factory function
export function getTemplateForExercise(exerciseId: string): XLSX.WorkBook | null {
  const templates: Record<string, () => XLSX.WorkBook> = {
    'dcf-ex1-revenue-ebitda': createExercise1StarterTemplate,
    'excel-basics-sum-average': createExcelBasicsTemplate,
    'excel-vlookup-data': createVLOOKUPTemplate,
    'income-statement-analysis': createIncomeStatementTemplate,
    'excel-if-conditional': createIfConditionalTemplate,
  };

  const templateFn = templates[exerciseId];
  return templateFn ? templateFn() : null;
}

// Get template filename for an exercise
export function getTemplateFilename(exerciseId: string): string {
  const filenames: Record<string, string> = {
    'dcf-ex1-revenue-ebitda': 'DCF_Exercise1_Starter.xlsx',
    'excel-basics-sum-average': 'Excel_Basics_SUM_AVERAGE.xlsx',
    'excel-vlookup-data': 'VLOOKUP_Data_Analysis.xlsx',
    'income-statement-analysis': 'Income_Statement_Analysis.xlsx',
    'excel-if-conditional': 'IF_Conditional_Logic.xlsx',
  };

  return filenames[exerciseId] || `${exerciseId}_template.xlsx`;
}

export function workbookToBuffer(workbook: XLSX.WorkBook): Uint8Array {
  return XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
}

export function workbookToBase64(workbook: XLSX.WorkBook): string {
  return XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });
}
