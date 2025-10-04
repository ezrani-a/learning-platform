// components/Achievements.tsx
'use client';

import { useState, useEffect } from 'react';
import { auth } from '@/lib/auth';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  total: number;
  type: 'lessons' | 'streak' | 'courses' | 'challenges';
}

export default function Achievements() {
  const [user] = useState(auth.getCurrentUser());
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    if (user) {
      loadAchievements();
    }
  }, [user]);

  const loadAchievements = () => {
    const userAchievements: Achievement[] = [
      {
        id: 'first_lesson',
        title: 'First Steps',
        description: 'Complete your first lesson',
        icon: '🚀',
        unlocked: !!user && user.completedLessons.length > 0,
        progress: !!user && user.completedLessons.length > 0 ? 1 : 0,
        total: 1,
        type: 'lessons'
      },
      {
        id: 'fast_learner',
        title: 'Fast Learner',
        description: 'Complete 5 lessons',
        icon: '⚡',
        unlocked: !!user && user.completedLessons.length >= 5,
        progress: !!user ? Math.min(user.completedLessons.length, 5) : 0,
        total: 5,
        type: 'lessons'
      },
      {
        id: 'dedicated_student',
        title: 'Dedicated Student',
        description: 'Complete 10 lessons',
        icon: '📚',
        unlocked: !!user && user.completedLessons.length >= 10,
        progress: !!user ? Math.min(user.completedLessons.length, 10) : 0,
        total: 10,
        type: 'lessons'
      },
      {
        id: 'week_streak',
        title: 'Weekly Warrior',
        description: 'Maintain a 7-day learning streak',
        icon: '🔥',
        unlocked: false,
        progress: 3,
        total: 7,
        type: 'streak'
      },
      {
        id: 'js_master',
        title: 'JavaScript Novice',
        description: 'Complete JavaScript Fundamentals course',
        icon: '🟨',
        unlocked: !!user && user.completedLessons.some(lesson => lesson.includes('js-')),
        progress: !!user ? user.completedLessons.filter(lesson => lesson.includes('js-')).length : 0,
        total: 3,
        type: 'courses'
      }
    ];
    
    setAchievements(userAchievements);
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="card p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Achievements</h2>
        <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full">
          <span className="text-blue-600 font-semibold">{unlockedCount}/{achievements.length}</span>
          <span className="text-blue-400">unlocked</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map(achievement => (
          <div
            key={achievement.id}
            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
              achievement.unlocked
                ? 'border-green-200 bg-green-50 transform hover:scale-105'
                : 'border-gray-200 bg-gray-50 opacity-75'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`text-2xl p-3 rounded-full ${
                achievement.unlocked ? 'bg-green-100' : 'bg-gray-200'
              }`}>
                {achievement.icon}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold ${
                  achievement.unlocked ? 'text-green-800' : 'text-gray-700'
                }`}>
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        achievement.unlocked ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-gray-500">
                    {achievement.progress}/{achievement.total}
                  </span>
                </div>
              </div>
              {achievement.unlocked && (
                <div className="text-green-500 text-xl">🎉</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}