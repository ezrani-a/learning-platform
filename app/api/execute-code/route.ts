// app/api/execute-code/route.ts
import { NextRequest, NextResponse } from 'next/server';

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

    // Execute code based on exercise type
    const result = await executeCodeSafely(code, exerciseId);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Code execution error:', error);
    return NextResponse.json(
      { error: 'Failed to execute code' },
      { status: 500 }
    );
  }
}

async function executeCodeSafely(code: string, exerciseId: string) {
  // For security, in a real application, use:
  // 1. Docker containers
  // 2. Serverless functions with timeouts
  // 3. External code execution services
  
  // Simple simulation for development
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Security checks - prevent dangerous operations
  const dangerousPatterns = [
    'process.exit',
    'require(',
    'import(',
    'eval(',
    'Function(',
    'fetch(',
    'XMLHttpRequest',
    'fetch',
    'window',
    'document',
    'localStorage',
    'sessionStorage',
    'fs.',
    'child_process',
    'exec',
    'spawn'
  ];

  for (const pattern of dangerousPatterns) {
    if (code.includes(pattern)) {
      return { 
        error: `Security violation: ${pattern} is not allowed`,
        output: null 
      };
    }
  }

  try {
    // Mock execution based on exercise ID
    switch (exerciseId) {
      case 'ex-variables-1':
        return validateVariablesExercise(code);
      
      case 'ex-functions-1':
        return validateFunctionsExercise(code);
      
      default:
        return { 
          output: 'Code executed successfully (mock output)',
          error: null 
        };
    }
  } catch (error) {
    return { 
      error: `Execution error: ${(error as Error).message}`,
      output: null 
    };
  }
}

function validateVariablesExercise(code: string) {
  const lines = code.split('\n').filter(line => line.trim() !== '');

  // Check for variable declaration
  const hasVariableDeclaration = lines.some(line => 
    line.includes('const name') || 
    line.includes('let name') || 
    line.includes('var name')
  );

  // Check for assignment
  const hasAssignment = lines.some(line => 
    line.includes('=') && line.includes('name')
  );

  // Check for string value
  const hasStringValue = lines.some(line => 
    (line.includes('"') || line.includes("'")) && 
    line.includes('name')
  );

  if (hasVariableDeclaration && hasAssignment && hasStringValue) {
    return {
      output: '✅ Perfect! You successfully created a variable called "name" with a string value.',
      error: null
    };
  } else {
    let feedback = '❌ Almost there! Issues found:\n';
    
    if (!hasVariableDeclaration) {
      feedback += '- Missing variable declaration (use const, let, or var)\n';
    }
    if (!hasAssignment) {
      feedback += '- Missing assignment operator (=)\n';
    }
    if (!hasStringValue) {
      feedback += '- Missing string value (use quotes)\n';
    }
    
    return {
      output: feedback,
      error: 'Validation failed'
    };
  }
}

function validateFunctionsExercise(code: string) {
  // Example for a function exercise
  const hasFunction = code.includes('function') || code.includes('=>');
  const hasReturn = code.includes('return');

  if (hasFunction && hasReturn) {
    return {
      output: '✅ Great! Function created successfully.',
      error: null
    };
  } else {
    return {
      output: '❌ Make sure to create a function that returns a value.',
      error: 'Validation failed'
    };
  }
}