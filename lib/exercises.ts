import { Course } from "@/types";

// lib/exercises.ts
export const sampleCourses: Course[] = [
  {
    id: 'js-basics',
    title: 'JavaScript Basics',
    description: 'Learn fundamental JavaScript concepts',
    lessons: [
      {
        id: 'variables',
        title: 'Variables and Data Types',
        content: 'Learn how to declare variables...',
        order: 1,
        exercise: {
          id: 'ex-variables-1',
          type: 'code',
          question: 'Create a variable called "name" and assign your name to it',
          initialCode: `// Write your solution here\n`,
          correctAnswer: `const name = "Your Name";`,
          hints: [
            'Use const to declare a variable',
            'Assign a string value'
          ],
          tests: [
            {
              input: '',
              expectedOutput: 'variable "name" exists'
            }
          ]
        }
      }
    ]
  }
];