import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';

export const ifConditionalConfig: ExerciseConfig = {
  exercise_id: 'excel-if-conditional',
  exercise_name: 'Excel IF Statements & Conditional Logic',
  passing_score: 70,
  time_limit_minutes: 25,
  checks: [
    // Pass/Fail status checks
    {
      id: 'status_student1',
      cell: 'D3',
      type: 'string_value',
      expected_value: 'Pass',
      tolerance: 0,
      points: 8,
      error_message: 'Student 1 (85%) should be "Pass" - score >= 70'
    },
    {
      id: 'status_student2',
      cell: 'D4',
      type: 'string_value',
      expected_value: 'Fail',
      tolerance: 0,
      points: 8,
      error_message: 'Student 2 (65%) should be "Fail" - score < 70'
    },
    {
      id: 'status_student3',
      cell: 'D5',
      type: 'string_value',
      expected_value: 'Pass',
      tolerance: 0,
      points: 8,
      error_message: 'Student 3 (92%) should be "Pass"'
    },
    {
      id: 'status_student4',
      cell: 'D6',
      type: 'string_value',
      expected_value: 'Pass',
      tolerance: 0,
      points: 8,
      error_message: 'Student 4 (70%) should be "Pass" - exactly at threshold'
    },
    {
      id: 'status_student5',
      cell: 'D7',
      type: 'string_value',
      expected_value: 'Fail',
      tolerance: 0,
      points: 8,
      error_message: 'Student 5 (58%) should be "Fail"'
    },
    // IF formula check
    {
      id: 'if_formula_check',
      cell: 'D3',
      type: 'formula_contains',
      expected_pattern: 'IF',
      points: 10,
      error_message: 'Use the IF function to determine Pass/Fail status'
    },
    // Grade letter checks (nested IF)
    {
      id: 'grade_student1',
      cell: 'E3',
      type: 'string_value',
      expected_value: 'B',
      tolerance: 0,
      points: 8,
      error_message: 'Student 1 (85%) should get grade "B" (80-89)'
    },
    {
      id: 'grade_student2',
      cell: 'E4',
      type: 'string_value',
      expected_value: 'D',
      tolerance: 0,
      points: 8,
      error_message: 'Student 2 (65%) should get grade "D" (60-69)'
    },
    {
      id: 'grade_student3',
      cell: 'E5',
      type: 'string_value',
      expected_value: 'A',
      tolerance: 0,
      points: 8,
      error_message: 'Student 3 (92%) should get grade "A" (90+)'
    },
    {
      id: 'grade_student4',
      cell: 'E6',
      type: 'string_value',
      expected_value: 'C',
      tolerance: 0,
      points: 8,
      error_message: 'Student 4 (70%) should get grade "C" (70-79)'
    },
    {
      id: 'grade_student5',
      cell: 'E7',
      type: 'string_value',
      expected_value: 'F',
      tolerance: 0,
      points: 8,
      error_message: 'Student 5 (58%) should get grade "F" (<60)'
    },
    // COUNTIF for counting passes
    {
      id: 'count_pass',
      cell: 'D9',
      type: 'value',
      expected_value: 3,
      tolerance: 0,
      points: 5,
      error_message: 'Total Pass count should be 3'
    },
    // COUNTIF formula check
    {
      id: 'countif_check',
      cell: 'D9',
      type: 'formula_contains',
      expected_pattern: 'COUNTIF',
      points: 5,
      error_message: 'Use COUNTIF to count the number of passes'
    }
  ]
};

export const ifConditionalMetadata: ExerciseMetadata = {
  id: 'excel-if-conditional',
  name: 'Excel IF Statements & Conditional Logic',
  description: 'Master IF statements, nested IFs, and COUNTIF for conditional analysis.',
  scenario: "You are a teaching assistant processing exam results. You need to determine each student's pass/fail status and letter grade based on their score, then count the total number of passing students.",
  tasks: [
    'Use IF to determine Pass/Fail status (Pass if score >= 70)',
    'Use nested IF statements to assign letter grades (A=90+, B=80-89, C=70-79, D=60-69, F=<60)',
    'Use COUNTIF to count the total number of students who passed'
  ],
  assumptions: [
    { label: 'Passing Score', value: '70% or higher' },
    { label: 'Grade Scale', value: 'A: 90+, B: 80-89, C: 70-79, D: 60-69, F: <60' },
    { label: 'Students', value: '5 students with varying scores' }
  ],
  tips: [
    'IF syntax: =IF(condition, value_if_true, value_if_false)',
    'Nested IF: =IF(C3>=90,"A",IF(C3>=80,"B",IF(C3>=70,"C",IF(C3>=60,"D","F"))))',
    'COUNTIF syntax: =COUNTIF(range, criteria)',
    'Use "Pass" and "Fail" exactly as shown (case sensitive in grading)'
  ],
  time_limit_minutes: 25,
  passing_score: 70,
  difficulty: 'beginner',
  category: 'Excel Skills'
};
