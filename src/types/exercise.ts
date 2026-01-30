export interface GradingCheck {
  id: string;
  cell: string;
  type: 'value' | 'formula_contains' | 'string_value';
  expected_value?: number | string;
  expected_pattern?: string;
  tolerance?: number;
  points: number;
  error_message: string;
}

export interface ExerciseConfig {
  exercise_id: string;
  exercise_name: string;
  passing_score: number;
  time_limit_minutes: number;
  checks: GradingCheck[];
}

export interface ExerciseMetadata {
  id: string;
  name: string;
  description: string;
  scenario: string;
  tasks: string[];
  assumptions: {
    label: string;
    value: string;
  }[];
  tips: string[];
  time_limit_minutes: number;
  passing_score: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
}

export interface CheckResult {
  check_id: string;
  passed: boolean;
  points_earned: number;
  points_possible: number;
  actual_value?: number | string;
  expected_value?: number | string;
  message: string;
}

export interface GradingResult {
  exercise_id: string;
  total_score: number;
  max_score: number;
  percentage: number;
  passed: boolean;
  check_results: CheckResult[];
  submitted_at: string;
}
