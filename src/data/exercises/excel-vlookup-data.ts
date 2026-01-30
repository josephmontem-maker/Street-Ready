import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';

export const vlookupConfig: ExerciseConfig = {
  exercise_id: 'excel-vlookup-data',
  exercise_name: 'VLOOKUP & Data Analysis',
  passing_score: 70,
  time_limit_minutes: 25,
  checks: [
    // VLOOKUP results for employee data
    {
      id: 'lookup_emp1_dept',
      cell: 'H3',
      type: 'string_value',
      expected_value: 'Engineering',
      tolerance: 0,
      points: 10,
      error_message: 'Employee 1001 Department should be "Engineering" - use VLOOKUP'
    },
    {
      id: 'lookup_emp2_dept',
      cell: 'H4',
      type: 'string_value',
      expected_value: 'Marketing',
      tolerance: 0,
      points: 10,
      error_message: 'Employee 1003 Department should be "Marketing" - use VLOOKUP'
    },
    {
      id: 'lookup_emp3_dept',
      cell: 'H5',
      type: 'string_value',
      expected_value: 'Finance',
      tolerance: 0,
      points: 10,
      error_message: 'Employee 1005 Department should be "Finance" - use VLOOKUP'
    },
    // VLOOKUP formula check
    {
      id: 'vlookup_formula_check',
      cell: 'H3',
      type: 'formula_contains',
      expected_pattern: 'VLOOKUP',
      points: 10,
      error_message: 'Use the VLOOKUP function to look up department data'
    },
    // Salary lookups
    {
      id: 'lookup_emp1_salary',
      cell: 'I3',
      type: 'value',
      expected_value: 85000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Employee 1001 Salary should be $85,000'
    },
    {
      id: 'lookup_emp2_salary',
      cell: 'I4',
      type: 'value',
      expected_value: 72000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Employee 1003 Salary should be $72,000'
    },
    {
      id: 'lookup_emp3_salary',
      cell: 'I5',
      type: 'value',
      expected_value: 95000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Employee 1005 Salary should be $95,000'
    },
    // Total salary calculation
    {
      id: 'total_salary',
      cell: 'I7',
      type: 'value',
      expected_value: 252000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Total Salary should be the SUM of all looked-up salaries'
    },
    // Average salary
    {
      id: 'avg_salary',
      cell: 'I8',
      type: 'value',
      expected_value: 84000,
      tolerance: 0.01,
      points: 10,
      error_message: 'Average Salary should use the AVERAGE function'
    },
    // SUM formula check on total
    {
      id: 'sum_formula_check',
      cell: 'I7',
      type: 'formula_contains',
      expected_pattern: 'SUM',
      points: 5,
      error_message: 'Use SUM function for total salary calculation'
    },
    // AVERAGE formula check
    {
      id: 'avg_formula_check',
      cell: 'I8',
      type: 'formula_contains',
      expected_pattern: 'AVERAGE',
      points: 5,
      error_message: 'Use AVERAGE function for average salary calculation'
    }
  ]
};

export const vlookupMetadata: ExerciseMetadata = {
  id: 'excel-vlookup-data',
  name: 'VLOOKUP & Data Analysis',
  description: 'Learn to use VLOOKUP to retrieve data from tables and combine with analysis functions.',
  scenario: "You are an HR analyst preparing a report on selected employees. You have a master employee database and need to look up specific employee information based on their Employee ID.",
  tasks: [
    'Use VLOOKUP to find each employee\'s Department from the database',
    'Use VLOOKUP to find each employee\'s Salary from the database',
    'Calculate the Total Salary for all selected employees',
    'Calculate the Average Salary across selected employees'
  ],
  assumptions: [
    { label: 'Database Location', value: 'Columns A-D contain the employee database' },
    { label: 'Lookup Key', value: 'Employee ID (Column A)' },
    { label: 'Department', value: 'Column C in database' },
    { label: 'Salary', value: 'Column D in database' }
  ],
  tips: [
    'VLOOKUP syntax: =VLOOKUP(lookup_value, table_array, col_index_num, FALSE)',
    'Use FALSE for exact match lookups',
    'Department is in column 3 of the database range',
    'Salary is in column 4 of the database range',
    'Make sure to use absolute references ($) for the table range'
  ],
  time_limit_minutes: 25,
  passing_score: 70,
  difficulty: 'intermediate',
  category: 'Excel Skills'
};
