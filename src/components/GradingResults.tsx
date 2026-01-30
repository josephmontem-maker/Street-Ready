'use client';

import { GradingResult } from '@/types/exercise';

interface GradingResultsProps {
  result: GradingResult;
  passingScore: number;
}

export function GradingResults({ result, passingScore }: GradingResultsProps) {
  const passedChecks = result.check_results.filter(c => c.passed).length;
  const totalChecks = result.check_results.length;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Score Header */}
      <div className={`p-6 ${result.passed ? 'bg-green-50' : 'bg-red-50'}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {result.passed ? 'Congratulations!' : 'Keep Practicing'}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {result.passed
                ? 'You passed the exercise!'
                : `You need ${passingScore}% to pass. Try again!`}
            </p>
          </div>

          <div className="text-center">
            <div
              className={`text-4xl font-bold ${
                result.passed ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {result.percentage}%
            </div>
            <div className="text-sm text-gray-500">
              {result.total_score}/{result.max_score} points
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              result.passed ? 'bg-green-500' : 'bg-red-500'
            }`}
            style={{ width: `${result.percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span className="font-medium">Pass: {passingScore}%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="p-6">
        <h4 className="font-semibold text-gray-900 mb-4">
          Detailed Results ({passedChecks}/{totalChecks} checks passed)
        </h4>

        <div className="space-y-3">
          {result.check_results.map((check) => (
            <div
              key={check.check_id}
              className={`p-4 rounded-lg border ${
                check.passed
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {check.passed ? (
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className={`font-medium ${check.passed ? 'text-green-800' : 'text-red-800'}`}>
                      {check.message}
                    </p>
                    {!check.passed && check.actual_value !== undefined && (
                      <p className="text-sm text-gray-600 mt-1">
                        Your answer: <code className="bg-gray-100 px-1 rounded">{String(check.actual_value)}</code>
                        {check.expected_value !== undefined && (
                          <> | Expected: <code className="bg-gray-100 px-1 rounded">{String(check.expected_value)}</code></>
                        )}
                      </p>
                    )}
                  </div>
                </div>
                <span className={`text-sm font-medium ${check.passed ? 'text-green-600' : 'text-gray-400'}`}>
                  +{check.points_earned}/{check.points_possible}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
