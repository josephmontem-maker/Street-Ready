import { NextResponse } from 'next/server';
import { getAllExercises } from '@/data/exercises';

export async function GET() {
  const exercises = getAllExercises();
  return NextResponse.json(exercises);
}
