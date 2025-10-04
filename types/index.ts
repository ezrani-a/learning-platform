// types/index.ts
export interface User {
  id: string;
  email: string;
  progress: UserProgress[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  exercise: Exercise;
  order: number;
}

export interface Exercise {
  id: string;
  type: 'code' | 'quiz' | 'diagram';
  question: string;
  initialCode?: string;
  correctAnswer: string;
  hints: string[];
  tests: TestCase[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  completed: boolean;
  codeSolution?: string;
}