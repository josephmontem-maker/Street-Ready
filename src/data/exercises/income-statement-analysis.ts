import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';

export const incomeStatementConfig: ExerciseConfig = {
  exercise_id: 'income-statement-analysis',
  exercise_name: 'Income Statement Analysis',
  passing_score: 70,
  time_limit_minutes: 30,
  checks: [
    // Gross Profit calculations
    {
      id: 'gross_profit_y1',
      cell: 'B6',
      type: 'value',
      expected_value: 600000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 1 Gross Profit = Revenue - COGS'
    },
    {
      id: 'gross_profit_y2',
      cell: 'C6',
      type: 'value',
      expected_value: 700000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 2 Gross Profit = Revenue - COGS'
    },
    {
      id: 'gross_profit_y3',
      cell: 'D6',
      type: 'value',
      expected_value: 840000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 3 Gross Profit = Revenue - COGS'
    },
    // Gross Margin %
    {
      id: 'gross_margin_y1',
      cell: 'B7',
      type: 'value',
      expected_value: 0.40,
      tolerance: 0.02,
      points: 6,
      error_message: 'Year 1 Gross Margin = Gross Profit / Revenue (should be 40%)'
    },
    {
      id: 'gross_margin_y2',
      cell: 'C7',
      type: 'value',
      expected_value: 0.4375,
      tolerance: 0.02,
      points: 6,
      error_message: 'Year 2 Gross Margin = Gross Profit / Revenue (should be ~43.75%)'
    },
    // Operating Income
    {
      id: 'operating_income_y1',
      cell: 'B11',
      type: 'value',
      expected_value: 300000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 1 Operating Income = Gross Profit - SG&A - R&D'
    },
    {
      id: 'operating_income_y2',
      cell: 'C11',
      type: 'value',
      expected_value: 380000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 2 Operating Income = Gross Profit - SG&A - R&D'
    },
    {
      id: 'operating_income_y3',
      cell: 'D11',
      type: 'value',
      expected_value: 490000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 3 Operating Income = Gross Profit - SG&A - R&D'
    },
    // Operating Margin %
    {
      id: 'operating_margin_y1',
      cell: 'B12',
      type: 'value',
      expected_value: 0.20,
      tolerance: 0.02,
      points: 6,
      error_message: 'Year 1 Operating Margin = Operating Income / Revenue (should be 20%)'
    },
    // Net Income (Pre-Tax Income × (1 - 30%))
    // Y1: 300000 × 0.70 = 210000
    // Y2: (380000 - 7000) × 0.70 = 373000 × 0.70 = 261100
    // Y3: (490000 - 10000) × 0.70 = 480000 × 0.70 = 336000
    {
      id: 'net_income_y1',
      cell: 'B16',
      type: 'value',
      expected_value: 210000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 1 Net Income = Pre-Tax Income × (1 - Tax Rate)'
    },
    {
      id: 'net_income_y2',
      cell: 'C16',
      type: 'value',
      expected_value: 261100,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 2 Net Income = Pre-Tax Income × (1 - Tax Rate)'
    },
    {
      id: 'net_income_y3',
      cell: 'D16',
      type: 'value',
      expected_value: 336000,
      tolerance: 0.02,
      points: 8,
      error_message: 'Year 3 Net Income = Pre-Tax Income × (1 - Tax Rate)'
    },
    // Formula checks
    {
      id: 'gross_profit_formula',
      cell: 'B6',
      type: 'formula_contains',
      expected_pattern: 'B4',
      points: 5,
      error_message: 'Gross Profit formula should reference Revenue (B4)'
    },
    {
      id: 'operating_income_formula',
      cell: 'B11',
      type: 'formula_contains',
      expected_pattern: 'B6',
      points: 5,
      error_message: 'Operating Income formula should reference Gross Profit (B6)'
    }
  ]
};

export const incomeStatementMetadata: ExerciseMetadata = {
  id: 'income-statement-analysis',
  name: 'Income Statement Analysis',
  description: 'Build a complete 3-year income statement model with gross profit, operating income, and net income calculations.',
  scenario: "You are a financial analyst at J.P. Morgan preparing an income statement analysis for RetailCorp, a growing retail company. Your managing director needs a clear breakdown of profitability metrics.",
  tasks: [
    'Calculate Gross Profit for each year (Revenue - COGS)',
    'Calculate Gross Margin % (Gross Profit / Revenue)',
    'Calculate Operating Income (Gross Profit - Operating Expenses)',
    'Calculate Operating Margin %',
    'Calculate Net Income after applying the tax rate'
  ],
  assumptions: [
    { label: 'Tax Rate', value: '30% for all years' },
    { label: 'Revenue Growth', value: 'Year 1: $1.5M, Year 2: $1.6M, Year 3: $2.0M' },
    { label: 'COGS', value: 'Given for each year' },
    { label: 'Operating Expenses', value: 'SG&A and R&D provided' }
  ],
  tips: [
    'Gross Profit = Revenue - Cost of Goods Sold',
    'Operating Income = Gross Profit - SG&A - R&D',
    'Pre-Tax Income = Operating Income - Interest Expense',
    'Net Income = Pre-Tax Income × (1 - Tax Rate)',
    'Use cell references to maintain formula integrity'
  ],
  time_limit_minutes: 30,
  passing_score: 70,
  difficulty: 'intermediate',
  category: 'Financial Modeling'
};
