import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';
import { exercise1Config, exercise1Metadata } from './dcf-ex1-revenue-ebitda';
import { excelBasicsConfig, excelBasicsMetadata } from './excel-basics-sum-average';
import { vlookupConfig, vlookupMetadata } from './excel-vlookup-data';
import { incomeStatementConfig, incomeStatementMetadata } from './income-statement-analysis';
import { ifConditionalConfig, ifConditionalMetadata } from './excel-if-conditional';

export const exerciseConfigs: Record<string, ExerciseConfig> = {
  'dcf-ex1-revenue-ebitda': exercise1Config,
  'excel-basics-sum-average': excelBasicsConfig,
  'excel-vlookup-data': vlookupConfig,
  'income-statement-analysis': incomeStatementConfig,
  'excel-if-conditional': ifConditionalConfig,
};

export const exerciseMetadata: Record<string, ExerciseMetadata> = {
  'dcf-ex1-revenue-ebitda': exercise1Metadata,
  'excel-basics-sum-average': excelBasicsMetadata,
  'excel-vlookup-data': vlookupMetadata,
  'income-statement-analysis': incomeStatementMetadata,
  'excel-if-conditional': ifConditionalMetadata,
};

export const getAllExercises = (): ExerciseMetadata[] => {
  return Object.values(exerciseMetadata);
};

export const getExerciseById = (id: string): ExerciseMetadata | undefined => {
  return exerciseMetadata[id];
};

export const getExerciseConfig = (id: string): ExerciseConfig | undefined => {
  return exerciseConfigs[id];
};

export const getExercisesByCategory = (category: string): ExerciseMetadata[] => {
  return Object.values(exerciseMetadata).filter(ex => ex.category === category);
};

export const getCategories = (): string[] => {
  const categories = new Set(Object.values(exerciseMetadata).map(ex => ex.category));
  return Array.from(categories);
};

export const getExercisesByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced'): ExerciseMetadata[] => {
  return Object.values(exerciseMetadata).filter(ex => ex.difficulty === difficulty);
};
