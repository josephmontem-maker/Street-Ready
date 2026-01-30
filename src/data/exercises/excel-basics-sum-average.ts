import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';

export const excelBasicsConfig: ExerciseConfig = {
  exercise_id: 'excel-basics-sum-average',
  exercise_name: 'Excel Fundamentals: SUM, AVERAGE & Basic Functions',
  passing_score: 70,
  time_limit_minutes: 20,
  checks: [
    // Total Sales calculations
    {
      id: 'total_q1',
      cell: 'B8',
      type: 'value',
      expected_value: 45000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Q1 Total should be the SUM of all product sales in Q1'
    },
    {
      id: 'total_q2',
      cell: 'C8',
      type: 'value',
      expected_value: 52000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Q2 Total should be the SUM of all product sales in Q2'
    },
    {
      id: 'total_q3',
      cell: 'D8',
      type: 'value',
      expected_value: 61000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Q3 Total should be the SUM of all product sales in Q3'
    },
    {
      id: 'total_q4',
      cell: 'E8',
      type: 'value',
      expected_value: 72000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Q4 Total should be the SUM of all product sales in Q4'
    },
    // SUM formula check
    {
      id: 'sum_formula_check',
      cell: 'B8',
      type: 'formula_contains',
      expected_pattern: 'SUM',
      points: 5,
      error_message: 'Use the SUM function to calculate totals'
    },
    // Annual totals
    {
      id: 'annual_product_a',
      cell: 'F3',
      type: 'value',
      expected_value: 46000,
      tolerance: 0.01,
      points: 8,
      error_message: 'Product A Annual Total should sum Q1-Q4'
    },
    {
      id: 'annual_product_b',
      cell: 'F4',
      type: 'value',
      expected_value: 56000,
      tolerance: 0.01,
      points: 8,
      error_message: 'Product B Annual Total should sum Q1-Q4'
    },
    {
      id: 'annual_product_c',
      cell: 'F5',
      type: 'value',
      expected_value: 68000,
      tolerance: 0.01,
      points: 8,
      error_message: 'Product C Annual Total should sum Q1-Q4'
    },
    {
      id: 'annual_product_d',
      cell: 'F6',
      type: 'value',
      expected_value: 60000,
      tolerance: 0.01,
      points: 8,
      error_message: 'Product D Annual Total should sum Q1-Q4'
    },
    // Average calculations
    {
      id: 'avg_q1',
      cell: 'B9',
      type: 'value',
      expected_value: 11250,
      tolerance: 0.01,
      points: 8,
      error_message: 'Q1 Average should be AVERAGE of all product sales in Q1'
    },
    // AVERAGE formula check
    {
      id: 'avg_formula_check',
      cell: 'B9',
      type: 'formula_contains',
      expected_pattern: 'AVERAGE',
      points: 5,
      error_message: 'Use the AVERAGE function to calculate averages'
    },
    // Grand total
    {
      id: 'grand_total',
      cell: 'F8',
      type: 'value',
      expected_value: 230000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Grand Total should be the sum of all quarterly totals'
    }
  ]
};

export const excelBasicsMetadata: ExerciseMetadata = {
  id: 'excel-basics-sum-average',
  name: 'Excel Fundamentals: SUM, AVERAGE & Basic Functions',
  description: 'Master essential Excel functions including SUM, AVERAGE, and cell references.',
  scenario: "You are a junior analyst at a retail company. Your manager has given you quarterly sales data for 4 products and needs you to calculate totals and averages for a board meeting presentation.",
  tasks: [
    'Calculate the Total Sales for each quarter (Q1-Q4) using SUM',
    'Calculate the Annual Total for each product',
    'Calculate the Average Sales per product for each quarter',
    'Calculate the Grand Total of all sales'
  ],
  assumptions: [
    { label: 'Products', value: '4 products (A, B, C, D)' },
    { label: 'Time Period', value: '4 quarters (Q1-Q4)' },
    { label: 'Data Type', value: 'Sales figures in dollars' }
  ],
  tips: [
    'Use =SUM(B3:B6) to sum a range of cells',
    'Use =AVERAGE(B3:B6) to calculate the average',
    'Double-check your range selections',
    'The Grand Total should equal approximately $230,000'
  ],
  time_limit_minutes: 20,
  passing_score: 70,
  difficulty: 'beginner',
  category: 'Excel Skills'
};
