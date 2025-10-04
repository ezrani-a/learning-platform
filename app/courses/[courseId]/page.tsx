// app/courses/[courseId]/page.tsx
import { redirect } from 'next/navigation';
import { realCourses } from '@/lib/courses';

interface CourseRedirectProps {
  params: { courseId: string };
}

export default function CourseRedirectPage({ params }: CourseRedirectProps) {
  const course = realCourses.find(c => c.id === params.courseId);
  if (!course || course.lessons.length === 0) {
    redirect('/courses');
  }
  redirect(`/courses/${course.id}/lessons/${course.lessons[0].id}`);
}


