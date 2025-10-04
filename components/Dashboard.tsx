// components/Dashboard.tsx
'use client';

import { useState, useEffect } from 'react';
import { auth } from '@/lib/auth';
import { realCourses } from '@/lib/courses';
import Link from 'next/link';
import Achievements from '@/components/Achievements';

interface ProgressStats {
  totalLessons: number;
  completedLessons: number;
  completionRate: number;
  streak: number;
  points: number;
}

export default function Dashboard() {
  const [user] = useState(auth.getCurrentUser());
  const [progress, setProgress] = useState<ProgressStats>({
    totalLessons: 0,
    completedLessons: 0,
    completionRate: 0,
    streak: 0,
    points: 0
  });

  useEffect(() => {
    if (user) {
      calculateProgress();
    }
  }, [user]);

  const calculateProgress = () => {
    let totalLessons = 0;
    realCourses.forEach(course => {
      totalLessons += course.lessons.length;
    });

    const completedLessons = user?.completedLessons.length || 0;
    const completionRate = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
    const points = completedLessons * 100;
    const streak = calculateStreak();

    setProgress({
      totalLessons,
      completedLessons,
      completionRate,
      points,
      streak
    });
  };

  const calculateStreak = () => {
    // Simple streak calculation based on recent activity
    return Math.floor(Math.random() * 7) + 1; // Mock data
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Please sign in to view your dashboard</h2>
          <Link href="/login" className="btn-primary">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-xl text-gray-600">Continue your learning journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{progress.completedLessons}/{progress.totalLessons}</h3>
            <p className="text-gray-600">Lessons Completed</p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{progress.completionRate.toFixed(1)}%</h3>
            <p className="text-gray-600">Completion Rate</p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔥</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{progress.streak} days</h3>
            <p className="text-gray-600">Learning Streak</p>
          </div>

          <div className="card p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{progress.points}</h3>
            <p className="text-gray-600">Points Earned</p>
          </div>
        </div>

        {/* Progress Visualization */}
        <div className="card p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Your Learning Progress</h2>
          <div className="space-y-6">
            {realCourses.map(course => {
              const completedCourseLessons = user.completedLessons.filter(lessonId => 
                course.lessons.some(lesson => lesson.id === lessonId)
              ).length;
              const courseProgress = (completedCourseLessons / course.lessons.length) * 100;
              
              return (
                <div key={course.id} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">{course.icon}</span>
                    <div>
                      <h3 className="font-semibold">{course.title}</h3>
                      <p className="text-sm text-gray-600">
                        {completedCourseLessons} of {course.lessons.length} lessons completed
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-32 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${courseProgress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{courseProgress.toFixed(0)}%</span>
                    <Link 
                      href={`/courses/${course.id}`}
                      className="btn-primary text-sm"
                    >
                      {courseProgress === 100 ? 'Review' : 'Continue'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-12">
          <Achievements />
        </div>

        {/* Recent Activity */}
        <div className="card p-8">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {user.completedLessons.slice(-5).reverse().map(lessonId => {
              const lesson = realCourses.flatMap(course => 
                course.lessons.find(lesson => lesson.id === lessonId)
              ).find(Boolean);
              
              if (!lesson) return null;
              
              return (
                <div key={lessonId} className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">✅</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800">Completed: {lesson.title}</h4>
                    <p className="text-sm text-green-600">Great job! You mastered this concept.</p>
                  </div>
                  <div className="ml-auto text-sm text-green-600">
                    Just now
                  </div>
                </div>
              );
            })}
            
            {user.completedLessons.length === 0 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">No activity yet</h3>
                <p className="text-gray-600 mb-4">Start your first lesson to see your progress here!</p>
                <Link href="/courses" className="btn-primary">
                  Browse Courses
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}