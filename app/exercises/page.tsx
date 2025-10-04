// app/exercises/page.tsx
import Link from 'next/link';
import { realCourses } from '@/lib/courses';

export default function ExercisesIndexPage() {
  const exercises = realCourses.flatMap(course =>
    course.lessons.map(lesson => ({
      courseId: course.id,
      courseTitle: course.title,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      exercise: lesson.exercise,
    }))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold gradient-text mb-2">Exercises</h1>
          <p className="text-gray-600">Practice problems from all courses</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exercises.map(({ courseId, courseTitle, lessonId, lessonTitle, exercise }) => (
            <div key={exercise.id} className="card p-6 hover:translate-y-[-2px] transition-transform">
              <h2 className="text-lg font-semibold mb-1">{lessonTitle}</h2>
              <p className="text-sm text-gray-600 mb-3">from {courseTitle}</p>
              <p className="text-gray-700 mb-4 line-clamp-3">{exercise.question}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 capitalize">{exercise.type}</span>
                <Link href={`/courses/${courseId}/lessons/${lessonId}`} className="btn-primary text-sm py-2 px-4">
                  Open
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


