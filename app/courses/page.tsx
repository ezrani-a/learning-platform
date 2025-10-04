// app/courses/page.tsx
import Link from 'next/link';
import { realCourses } from '@/lib/courses';

export default function CoursesIndexPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold gradient-text mb-2">Courses</h1>
          <p className="text-gray-600">Pick a path and start learning</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {realCourses.map(course => {
            const firstLesson = course.lessons[0];
            const href = firstLesson
              ? `/courses/${course.id}/lessons/${firstLesson.id}`
              : `/courses/${course.id}`;

            return (
              <div key={course.id} className="card p-6 hover:translate-y-[-2px] transition-transform">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-3xl">{course.icon}</span>
                  <div>
                    <h2 className="text-xl font-semibold">{course.title}</h2>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="capitalize bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{course.level}</span>
                      <span className="text-gray-500">⏱ {course.duration}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 line-clamp-3">{course.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{course.lessons.length} lessons</span>
                  <Link href={href} className="btn-primary text-sm py-2 px-4">Start learning</Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


