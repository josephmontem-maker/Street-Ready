'use client';

import Link from 'next/link';
import { ExerciseMetadata } from '@/types/exercise';

interface ExerciseCardProps {
  exercise: ExerciseMetadata;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800',
};

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <Link href={`/exercises/${exercise.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200 cursor-pointer">
        <div className="flex justify-between items-start mb-3">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {exercise.category}
          </span>
          <span className={`text-xs font-medium px-2 py-1 rounded capitalize ${difficultyColors[exercise.difficulty]}`}>
            {exercise.difficulty}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {exercise.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {exercise.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{exercise.time_limit_minutes} min</span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Pass: {exercise.passing_score}%</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
