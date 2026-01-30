import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';

export const exercise1Config: ExerciseConfig = {
  exercise_id: 'dcf-ex1-revenue-ebitda',
  exercise_name: 'DCF Exercise 1: Revenue & EBITDA Projections',
  passing_score: 70,
  time_limit_minutes: 30,
  checks: [
    {
      id: 'revenue_y1',
      cell: 'C3',
      type: 'value',
      expected_value: 1080.00,
      tolerance: 0.02,
      points: 10,
      error_message: 'Year 1 Revenue should be $1,000M × 1.08 = $1,080M'
    },
    {
      id: 'revenue_y2',
      cell: 'D3',
      type: 'value',
      expected_value: 1155.60,
      tolerance: 0.02,
      points: 10,
      error_message: 'Year 2 Revenue should be $1,080M × 1.07 = $1,155.60M'
    },
    {
      id: 'revenue_y3',
      cell: 'E3',
      type: 'value',
      expected_value: 1224.94,
      tolerance: 0.02,
      points: 10,
      error_message: 'Year 3 Revenue should be $1,155.60M × 1.06 = $1,224.94M'
    },
    {
      id: 'revenue_y4',
      cell: 'F3',
      type: 'value',
      expected_value: 1286.18,
      tolerance: 0.02,
      points: 10,
      error_message: 'Year 4 Revenue should be $1,224.94M × 1.05 = $1,286.18M'
    },
    {
      id: 'revenue_y5',
      cell: 'G3',
      type: 'value',
      expected_value: 1337.63,
      tolerance: 0.03,
      points: 15,
      error_message: 'Year 5 Revenue should be ~$1,338M'
    },
    {
      id: 'revenue_formula_check',
      cell: 'C3',
      type: 'formula_contains',
      expected_pattern: 'B3',
      points: 5,
      error_message: 'Year 1 Revenue formula should reference prior year (B3)'
    },
    {
      id: 'ebitda_y1',
      cell: 'C7',
      type: 'value',
      expected_value: 194.40,
      tolerance: 0.02,
      points: 10,
      error_message: 'Year 1 EBITDA = Revenue × EBITDA Margin'
    },
    {
      id: 'ebitda_y2',
      cell: 'D7',
      type: 'value',
      expected_value: 213.79,
      tolerance: 0.02,
      points: 10,
      error_message: 'Year 2 EBITDA = Revenue × EBITDA Margin'
    },
    {
      id: 'ebitda_y3',
      cell: 'E7',
      type: 'value',
      expected_value: 232.74,
      tolerance: 0.02,
      points: 5,
      error_message: 'Year 3 EBITDA = Revenue × EBITDA Margin'
    },
    {
      id: 'ebitda_y4',
      cell: 'F7',
      type: 'value',
      expected_value: 250.81,
      tolerance: 0.02,
      points: 5,
      error_message: 'Year 4 EBITDA = Revenue × EBITDA Margin'
    },
    {
      id: 'ebitda_y5',
      cell: 'G7',
      type: 'value',
      expected_value: 267.53,
      tolerance: 0.03,
      points: 10,
      error_message: 'Year 5 EBITDA should be ~$268M'
    }
  ]
};

export const exercise1Metadata: ExerciseMetadata = {
  id: 'dcf-ex1-revenue-ebitda',
  name: 'DCF Exercise 1: Revenue & EBITDA Projections',
  description: 'Build a 5-year revenue and EBITDA projection model for TechCo IPO valuation.',
  scenario: "You are a first-year analyst at Goldman Sachs. Your VP needs revenue and EBITDA projections for a software company called 'TechCo' for an IPO valuation.",
  tasks: [
    'Project revenue for Years 1-5 using the growth rates provided',
    'Calculate EBITDA using the margin assumptions',
    'Use formulas with cell references (not hardcoded numbers)'
  ],
  assumptions: [
    { label: 'Historical Revenue', value: '$1,000M' },
    { label: 'Growth Rates', value: '8%, 7%, 6%, 5%, 4% (declining)' },
    { label: 'EBITDA Margins', value: '18%, 18.5%, 19%, 19.5%, 20% (improving)' }
  ],
  tips: [
    'Use formulas like =B3*(1+C4) not =1000*1.08',
    'Each year should reference the prior year',
    'Year 5 Revenue should be approximately $1,338M',
    'Year 5 EBITDA should be approximately $268M'
  ],
  time_limit_minutes: 30,
  passing_score: 70,
  difficulty: 'beginner',
  category: 'DCF Modeling'
};
