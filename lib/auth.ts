// lib/auth.ts
export interface User {
    id: string;
    email: string;
    name: string;
    progress: UserProgress[];
    completedLessons: string[];
  }
  
  export interface UserProgress {
    userId: string;
    lessonId: string;
    completed: boolean;
    codeSolution?: string;
    completedAt?: Date;
  }
  
  // Simple session management (in real app, use NextAuth.js)
  let currentUser: User | null = null;
  
  export const auth = {
    signIn: (email: string, password: string): User | null => {
      // Simple mock authentication
      if (email && password.length >= 6) {
        currentUser = {
          id: '1',
          email,
          name: email.split('@')[0],
          progress: [],
          completedLessons: []
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        return currentUser;
      }
      return null;
    },

    signInWithProvider: (provider: 'google' | 'github'): User => {
      const providerMap = {
        google: { name: 'Google User', email: 'user@gmail.com' },
        github: { name: 'GitHub User', email: 'user@github.com' },
      } as const;
      const meta = providerMap[provider];
      currentUser = {
        id: Date.now().toString(),
        email: meta.email,
        name: meta.name,
        progress: [],
        completedLessons: []
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
      }
      return currentUser;
    },
  
    signUp: (email: string, password: string, name: string): User | null => {
      if (email && password.length >= 6 && name) {
        currentUser = {
          id: Date.now().toString(),
          email,
          name,
          progress: [],
          completedLessons: []
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        return currentUser;
      }
      return null;
    },
  
    signOut: () => {
      currentUser = null;
      localStorage.removeItem('currentUser');
    },
  
    getCurrentUser: (): User | null => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('currentUser');
        return stored ? JSON.parse(stored) : null;
      }
      return currentUser;
    },
  
    updateUserProgress: (lessonId: string, codeSolution?: string) => {
      const user = auth.getCurrentUser();
      if (user) {
        if (!user.completedLessons.includes(lessonId)) {
          user.completedLessons.push(lessonId);
          user.progress.push({
            userId: user.id,
            lessonId,
            completed: true,
            codeSolution,
            completedAt: new Date()
          });
          localStorage.setItem('currentUser', JSON.stringify(user));
        }
      }
    }
  };