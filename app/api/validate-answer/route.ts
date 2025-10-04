// app/api/validate-answer/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { sampleCourses } from '@/lib/exercises';

export async function POST(request: NextRequest) {
  try {
    const { code, exerciseId } = await request.json();

    // Validate input
    if (!code || !exerciseId) {
      return NextResponse.json(
        { error: 'Missing code or exerciseId' },
        { status: 400 }
      );
    }

    // Find the exercise
    const exercise = findExerciseById(exerciseId);
    
    if (!exercise) {
      return NextResponse.json(
        { error: 'Exercise not found' },
        { status: 404 }
      );
    }

    // Validate based on exercise type
    let validationResult;
    
    if (exercise.type === 'code') {
      validationResult = validateCodeExercise(code, exercise);
    } else if (exercise.type === 'quiz') {
      validationResult = validateQuizExercise(code, exercise);
    } else {
      validationResult = {
        passed: false,
        feedback: 'Exercise type not supported'
      };
    }

    return NextResponse.json({
      passed: validationResult.passed,
      feedback: validationResult.feedback,
      hints: validationResult.hints || [],
      exerciseId,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Validation error:', error);
    return NextResponse.json(
      { error: 'Validation failed' },
      { status: 500 }
    );
  }
}

function findExerciseById(exerciseId: string) {
  for (const course of sampleCourses) {
    for (const lesson of course.lessons) {
      if (lesson.exercise.id === exerciseId) {
        return lesson.exercise;
      }
    }
  }
  return null;
}

function validateCodeExercise(code: string, exercise: any) {
  const normalizedCode = code.trim().toLowerCase();
  
  switch (exercise.id) {
    case 'ex-variables-1':
      const hasNameVar = normalizedCode.includes('name');
      const hasDeclaration = normalizedCode.includes('const') || 
                           normalizedCode.includes('let') || 
                           normalizedCode.includes('var');
      const hasString = normalizedCode.includes('"') || normalizedCode.includes("'");
      const hasAssignment = normalizedCode.includes('=');

      const passed = hasNameVar && hasDeclaration && hasString && hasAssignment;
      
      return {
        passed,
        feedback: passed 
          ? 'Excellent! You correctly declared a variable with a string value.' 
          : 'Keep trying! Make sure to: 1. Declare a variable with const/let/var, 2. Name it "name", 3. Assign a string value using quotes',
        hints: [
          'Use the "const" keyword for declaration',
          'The variable name should be "name"',
          'Use equals sign (=) for assignment',
          'Wrap your text in quotes (" ")'
        ]
      };

    default:
      return {
        passed: false,
        feedback: 'Exercise validation not implemented',
        hints: ['Check the exercise instructions carefully']
      };
  }
}

function validateQuizExercise(answer: string, exercise: any) {
  const passed = answer === exercise.correctAnswer;
  
  return {
    passed,
    feedback: passed 
      ? 'Correct! Well done.' 
      : 'Incorrect. Try again or review the lesson material.',
    hints: exercise.hints || []
  };
}