// app/courses/[courseId]/lessons/[lessonId]/page.tsx
import { notFound } from 'next/navigation';
import { realCourses } from '@/lib/courses';
import EnhancedCodeEditor from '@/components/EnhancedCodeEditor';
import FreePlayRunner from '@/components/FreePlayRunner';
import NotesPanel from '@/components/NotesPanel';
import QuizComponent from '@/components/QuizComponent';

interface LessonPageProps {
  params: { courseId: string; lessonId: string };
}

export default function LessonPage({ params }: LessonPageProps) {
  const course = realCourses.find(c => c.id === params.courseId);
  if (!course) notFound();
  const lesson = course.lessons.find(l => l.id === params.lessonId);
  if (!lesson) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        <div className="card p-8 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-3xl">{course.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{lesson.title}</h1>
              <p className="text-gray-600">from <span className="font-semibold">{course.title}</span></p>
            </div>
          </div>
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: lesson.content }} />
        </div>

        <div className="card p-8">
          <h2 className="text-2xl font-bold mb-6">Exercise</h2>
          {lesson.exercise.type === 'code' && (
            <EnhancedCodeEditor 
              exerciseId={lesson.exercise.id}
              initialCode={lesson.exercise.initialCode || ''}
              question={lesson.exercise.question}
              solution={lesson.exercise.solution}
            />
          )}
          {lesson.exercise.type === 'quiz' && (
            <QuizComponent
              exerciseId={lesson.exercise.id}
              question={lesson.exercise.question}
              options={lesson.exercise.options || []}
              correctAnswer={lesson.exercise.correctAnswer}
            />
          )}
        </div>

        <div className="mt-8">
          <FreePlayRunner />
        </div>

        <div className="mt-8">
          <NotesPanel courseId={course.id} lessonId={lesson.id} />
        </div>
      </div>
    </div>
  );
}