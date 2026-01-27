import { ExerciseConfig, ExerciseMetadata } from '@/types/exercise';
import { exercise1Config, exercise1Metadata } from './dcf-ex1-revenue-ebitda';

export const exerciseConfigs: Record<string, ExerciseConfig> = {
  'dcf-ex1-revenue-ebitda': exercise1Config,
};

export const exerciseMetadata: Record<string, ExerciseMetadata> = {
  'dcf-ex1-revenue-ebitda': exercise1Metadata,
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
