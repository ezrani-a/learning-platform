// app/exercises/[exerciseId]/page.tsx
import { notFound } from 'next/navigation';
import CodeEditor from '@/components/CodeEditor';
import QuizComponent from '@/components/QuizComponent';
import { sampleCourses } from '@/lib/exercises';

interface ExercisePageProps {
  params: {
    exerciseId: string;
  };
  searchParams: {
    code?: string;
  };
}

export default function ExercisePage({ params, searchParams }: ExercisePageProps) {
  const exercise = findExerciseById(params.exerciseId);
  
  if (!exercise) {
    notFound();
  }

  const initialCode = searchParams.code 
    ? decodeURIComponent(searchParams.code)
    : exercise.initialCode || '';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Exercise</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">{exercise.question}</h2>
          
          {exercise.type === 'code' && (
            <CodeEditor 
              exerciseId={exercise.id}
              initialCode={initialCode}
            />
          )}
          
          {exercise.type === 'quiz' && (
            <QuizComponent
              exerciseId={exercise.id}
              question={exercise.question}
              Option={exercise.options || []}
              const correctAnswer={exercise.correctAnswer}
            />
          )}
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-semibold mb-2">Hints:</h3>
          <ul className="list-disc list-inside space-y-1">
            {exercise.hints.map((hint: any, index: any) => (
              <li key={index}>{hint}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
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