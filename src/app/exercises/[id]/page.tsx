'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { ExerciseMetadata, GradingResult } from '@/types/exercise';
import { FileUpload } from '@/components/FileUpload';
import { GradingResults } from '@/components/GradingResults';

interface ExercisePageProps {
  params: Promise<{ id: string }>;
}

export default function ExercisePage({ params }: ExercisePageProps) {
  const { id } = use(params);
  const [exercise, setExercise] = useState<ExerciseMetadata | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<GradingResult | null>(null);

  useEffect(() => {
    async function fetchExercise() {
      try {
        const response = await fetch(`/api/exercises/${id}`);
        if (!response.ok) {
          throw new Error('Exercise not found');
        }
        const data = await response.json();
        setExercise(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load exercise');
      } finally {
        setLoading(false);
      }
    }

    fetchExercise();
  }, [id]);

  const handleDownloadTemplate = () => {
    window.location.href = `/api/exercises/${id}/template`;
  };

  const handleFileUpload = async (file: File) => {
    setGrading(true);
    setResult(null);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`/api/exercises/${id}/grade`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to grade submission');
      }

      const gradingResult = await response.json();
      setResult(gradingResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to grade submission');
    } finally {
      setGrading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (error && !exercise) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Exercise Not Found</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Exercises
          </Link>
        </div>
      </div>
    );
  }

  if (!exercise) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <Link href="/" className="text-blue-600 hover:underline text-sm flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Exercises
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Exercise Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Meta */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {exercise.category}
                </span>
                <span className="text-sm text-gray-500">
                  {exercise.time_limit_minutes} min | Pass: {exercise.passing_score}%
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900">{exercise.name}</h1>
            </div>

            {/* Scenario */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h2 className="font-semibold text-blue-900 mb-2">Scenario</h2>
              <p className="text-blue-800">{exercise.scenario}</p>
            </div>

            {/* Your Task */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 mb-3">Your Task</h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                {exercise.tasks.map((task, index) => (
                  <li key={index}>{task}</li>
                ))}
              </ol>
            </div>

            {/* Key Assumptions */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 mb-3">Key Assumptions (Provided in Excel)</h2>
              <ul className="space-y-2">
                {exercise.assumptions.map((assumption, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 mt-1">&#8226;</span>
                    <span>
                      <strong>{assumption.label}:</strong> {assumption.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tips */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h2 className="font-semibold text-amber-900 mb-3">Tips</h2>
              <ul className="space-y-2">
                {exercise.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-amber-800">
                    <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Actions */}
          <div className="space-y-6">
            {/* Download Template */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 mb-3">Step 1: Download Template</h2>
              <button
                onClick={handleDownloadTemplate}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Excel Template
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Complete the yellow cells with formulas
              </p>
            </div>

            {/* Upload Submission */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 mb-3">Step 2: Upload Your Work</h2>
              <FileUpload onFileSelect={handleFileUpload} isLoading={grading} />
              {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
              )}
            </div>

            {/* Color Legend */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-gray-700 mb-2 text-sm">Color Legend</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-200 rounded" />
                  <span className="text-gray-600">Blue = Historical data (given)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-200 rounded" />
                  <span className="text-gray-600">Green = Assumptions (given)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-200 rounded" />
                  <span className="text-gray-600">Yellow = Fill with formulas</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="mt-8">
            <GradingResults result={result} passingScore={exercise.passing_score} />
          </div>
        )}
      </main>
    </div>
  );
}
