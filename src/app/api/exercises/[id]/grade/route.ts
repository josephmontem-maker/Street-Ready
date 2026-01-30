import { NextRequest, NextResponse } from 'next/server';
import { getExerciseConfig } from '@/data/exercises';
import { gradeSubmission } from '@/lib/grading-engine';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const config = getExerciseConfig(id);

  if (!config) {
    return NextResponse.json(
      { error: 'Exercise not found' },
      { status: 404 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel'
    ];

    if (!validTypes.includes(file.type) && !file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload an Excel file (.xlsx or .xls)' },
        { status: 400 }
      );
    }

    // Read file as ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    // Grade the submission
    const result = gradeSubmission(arrayBuffer, config, 'Model');

    return NextResponse.json(result);
  } catch (error) {
    console.error('Grading error:', error);
    return NextResponse.json(
      { error: 'Failed to grade submission. Please ensure the file is a valid Excel file.' },
      { status: 500 }
    );
  }
}
