import { NextRequest, NextResponse } from 'next/server';
import { getExerciseById } from '@/data/exercises';
import { createExercise1StarterTemplate, workbookToBuffer } from '@/lib/excel-templates';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const exercise = getExerciseById(id);

  if (!exercise) {
    return NextResponse.json(
      { error: 'Exercise not found' },
      { status: 404 }
    );
  }

  // Generate the appropriate template based on exercise ID
  let workbook;
  let filename;

  switch (id) {
    case 'dcf-ex1-revenue-ebitda':
      workbook = createExercise1StarterTemplate();
      filename = 'DCF_Exercise1_Starter.xlsx';
      break;
    default:
      return NextResponse.json(
        { error: 'Template not available for this exercise' },
        { status: 404 }
      );
  }

  const buffer = workbookToBuffer(workbook);

  return new Response(buffer as unknown as BodyInit, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${filename}"`,
    },
  });
}
