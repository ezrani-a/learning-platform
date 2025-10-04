// app/exercises/[exerciseId]/page.tsx
import { notFound } from 'next/navigation';
import EnhancedCodeEditor from '@/components/EnhancedCodeEditor';
import QuizComponent from '@/components/QuizComponent';
import LiveCollaboration from '@/components/LiveCollaboration';
import SmartAssistant from '@/components/SmartAssistant';
import Achievements from '@/components/Achievements';
import { realCourses } from '@/lib/courses';

interface ExercisePageProps {
  params: {
    exerciseId: string;
  };
  searchParams: {
    code?: string;
  };
}

function findExerciseById(exerciseId: string) {
  for (const course of realCourses) {
    for (const lesson of course.lessons) {
      if (lesson.exercise.id === exerciseId) {
        return {
          exercise: lesson.exercise,
          lesson,
          course
        };
      }
    }
  }
  return null;
}

export default function ExercisePage({ params, searchParams }: ExercisePageProps) {
  const result = findExerciseById(params.exerciseId);
  
  if (!result) {
    notFound();
  }

  const { exercise, lesson, course } = result;
  const initialCode = searchParams.code 
    ? decodeURIComponent(searchParams.code)
    : exercise.initialCode || '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <a href="/" className="hover:text-primary-600 transition-colors">Home</a>
          <span>›</span>
          <a href="/courses" className="hover:text-primary-600 transition-colors">Courses</a>
          <span>›</span>
          <a href={`/courses/${course.id}`} className="hover:text-primary-600 transition-colors">{course.title}</a>
          <span>›</span>
          <span className="text-gray-900 font-medium">{lesson.title}</span>
        </nav>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 2/3 width */}
          <div className="lg:col-span-2 space-y-8">
            {/* Lesson Header */}
            <div className="card p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{course.icon}</span>
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900">{lesson.title}</h1>
                      <p className="text-gray-600">from <span className="font-semibold text-primary-600">{course.title}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full capitalize">
                      {course.level}
                    </span>
                    <span className="text-gray-500">⏱️ {lesson.duration}</span>
                    <span className="text-gray-500">📖 Lesson {lesson.order}</span>
                  </div>
                </div>
              </div>

              {/* Lesson Content */}
              <div className="prose max-w-none mb-8">
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: lesson.content }} 
                />
              </div>
            </div>

            {/* Exercise Section */}
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">💻</span>
                Practice Exercise
              </h2>
              
              {exercise.type === 'code' && (
                <EnhancedCodeEditor 
                  exerciseId={exercise.id}
                  initialCode={initialCode}
                  question={exercise.question}
                  solution={exercise.solution}
                />
              )}
              
              {exercise.type === 'quiz' && (
                <QuizComponent
                  exerciseId={exercise.id}
                  question={exercise.question}
                  options={exercise.options || []}
                  correctAnswer={exercise.correctAnswer}
                />
              )}
            </div>

            {/* Hints Section */}
            <div className="card p-8">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="text-yellow-500">💡</span>
                Exercise Hints
              </h3>
              <div className="grid gap-3">
                {exercise.hints.map((hint: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <span className="text-yellow-600 font-bold mt-0.5">{index + 1}.</span>
                    <p className="text-gray-700">{hint}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - 1/3 width */}
          <div className="space-y-8">
            <LiveCollaboration exerciseId={exercise.id} />
            <SmartAssistant code={initialCode} exerciseId={exercise.id} />
            <Achievements />
            
            {/* Quick Navigation */}
            <div className="card p-6">
              <h3 className="font-semibold mb-4">Course Progress</h3>
              <div className="space-y-3">
                {course.lessons.map((courseLesson, index) => (
                  <a
                    key={courseLesson.id}
                    href={`/courses/${course.id}/lessons/${courseLesson.id}`}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                      courseLesson.id === lesson.id
                        ? 'bg-primary-100 border border-primary-200'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      courseLesson.id === lesson.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    <span className={`text-sm ${
                      courseLesson.id === lesson.id ? 'text-primary-700 font-medium' : 'text-gray-700'
                    }`}>
                      {courseLesson.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}