// lib/courses.ts
export interface Course {
    id: string;
    title: string;
    description: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    duration: string;
    lessons: Lesson[];
    icon: string;
    color: string;
  }
  
  export interface Lesson {
    id: string;
    title: string;
    content: string;
    exercise: Exercise;
    order: number;
    duration: string;
  }
  
  export interface Exercise {
    id: string;
    type: 'code' | 'quiz' | 'diagram';
    question: string;
    initialCode?: string;
    correctAnswer: string;
    hints: string[];
    tests?: TestCase[];
    options?: string[];
    solution?: string;
  }
  
  export interface TestCase {
    input: string;
    expectedOutput: string;
  }
  
  export const realCourses: Course[] = [
    {
      id: 'javascript-basics',
      title: 'JavaScript Fundamentals',
      description: 'Master the basics of JavaScript programming language',
      level: 'beginner',
      duration: '4 weeks',
      icon: '🟨',
      color: 'from-yellow-400 to-yellow-600',
      lessons: [
        {
          id: 'variables',
          title: 'Variables and Data Types',
          content: `
            <h2>Understanding Variables</h2>
            <p>Variables are containers for storing data values. In JavaScript, you can declare variables using:</p>
            <ul>
              <li><code>let</code> - for variables that can be reassigned</li>
              <li><code>const</code> - for variables that cannot be reassigned</li>
              <li><code>var</code> - older way (avoid in modern code)</li>
            </ul>
            <h3>Naming</h3>
            <p>Use camelCase, start with letters or <code>_</code>/<code>$</code>, and choose meaningful names.</p>
            <h3>Scope</h3>
            <p><code>let</code> and <code>const</code> are block-scoped; <code>var</code> is function-scoped.</p>
            <h3>Data Types</h3>
            <p>JavaScript has several data types:</p>
            <ul>
              <li><strong>String</strong>: Text data <code>"Hello World"</code></li>
              <li><strong>Number</strong>: Numeric data <code>42</code></li>
              <li><strong>Boolean</strong>: True/False values</li>
              <li><strong>Array</strong>: List of values <code>[1, 2, 3]</code></li>
              <li><strong>Object</strong>: Key-value pairs</li>
              <li><strong>null</strong> and <strong>undefined</strong></li>
            </ul>
            <h3>Best Practices</h3>
            <ul>
              <li>Prefer <code>const</code> by default; use <code>let</code> when reassignment is required.</li>
              <li>Avoid <code>var</code> in modern code.</li>
              <li>Initialize variables close to where they are used.</li>
            </ul>
          `,
          order: 1,
          duration: '15 min',
          exercise: {
            id: 'js-variables-1',
            type: 'code',
            question: 'Declare a constant variable called "firstName" and assign your name to it as a string.',
            initialCode: `// Declare your variable here\n\n// Example:\n// const firstName = "John";`,
            correctAnswer: 'const firstName = "',
            hints: [
              'Use the const keyword to declare a constant variable',
              'Variable names should be descriptive (camelCase)',
              'Strings must be wrapped in quotes (single or double)',
              'End the statement with a semicolon'
            ],
            tests: [
              {
                input: '',
                expectedOutput: 'firstName variable exists with string value'
              }
            ],
            solution: `const firstName = "Your Name";`
          }
        },
        {
          id: 'functions',
          title: 'Functions and Parameters',
          content: `
            <h2>What are Functions?</h2>
            <p>Functions are reusable blocks of code that perform specific tasks.</p>
            
            <h3>Function Declaration</h3>
            <pre><code>function functionName(parameters) {
    // code to execute
    return value;
  }</code></pre>
            
            <h3>Arrow Functions (Modern)</h3>
            <pre><code>const functionName = (parameters) => {
    // code to execute
    return value;
  };</code></pre>
            <h3>Parameters & Defaults</h3>
            <p>Provide default values and rest parameters for flexibility.</p>
            <pre><code>function greet(name = 'friend', ...rest) { return 'Hi ' + name; }</code></pre>
            <h3>Pure Functions</h3>
            <p>Prefer functions without side effects for testability.</p>
          `,
          order: 2,
          duration: '20 min',
          exercise: {
            id: 'js-functions-1',
            type: 'code',
            question: 'Create a function called "greet" that takes a "name" parameter and returns "Hello, [name]!"',
            initialCode: `// Create your function here\n\n// Example usage:\n// greet("Alice") should return "Hello, Alice!"`,
            correctAnswer: 'function greet',
            hints: [
              'Use the function keyword or arrow function syntax',
              'Remember to include the name parameter',
              'Use string concatenation or template literals',
              'Return the greeting string'
            ],
            solution: `function greet(name) {\n  return "Hello, " + name + "!";\n}\n\n// Or with arrow function:\n// const greet = (name) => "Hello, " + name + "!";`
          }
        },
        {
          id: 'arrays',
          title: 'Working with Arrays',
          content: `
            <h2>JavaScript Arrays</h2>
            <p>Arrays are used to store multiple values in a single variable.</p>
            
            <h3>Common Array Methods</h3>
            <ul>
              <li><code>push()</code> - Add to end</li>
              <li><code>pop()</code> - Remove from end</li>
              <li><code>map()</code> - Transform each element</li>
              <li><code>filter()</code> - Filter elements</li>
              <li><code>find()</code> - Find element</li>
            </ul>
          `,
          order: 3,
          duration: '25 min',
          exercise: {
            id: 'js-arrays-1',
            type: 'code',
            question: 'Create an array called "fruits" with three different fruit names, then add a fourth fruit using push().',
            initialCode: `// Create your array here\n\n// Then add a fourth fruit\n\n// The array should contain 4 fruits total`,
            correctAnswer: 'push',
            hints: [
              'Arrays are created with square brackets []',
              'Separate items with commas',
              'Use the push() method to add items',
              'Remember fruits should be strings'
            ],
            solution: `const fruits = ["apple", "banana", "orange"];\nfruits.push("grape");`
          }
        }
      ]
    },
    {
      id: 'html-css',
      title: 'HTML & CSS Fundamentals',
      description: 'Learn to build beautiful web pages with HTML and CSS',
      level: 'beginner',
      duration: '3 weeks',
      icon: '🎨',
      color: 'from-blue-400 to-purple-600',
      lessons: [
        {
          id: 'html-basics',
          title: 'HTML Structure',
          content: 'Learn the basic structure of HTML documents...',
          order: 1,
          duration: '20 min',
          exercise: {
            id: 'html-1',
            type: 'code',
            question: 'Create a basic HTML page with a title and a heading',
            initialCode: `<!DOCTYPE html>\n<html>\n<head>\n  <!-- Add title here -->\n</head>\n<body>\n  <!-- Add heading here -->\n</body>\n</html>`,
            correctAnswer: '<title>',
            hints: [
              'Use <title> tag in head section',
              'Use <h1> tag for main heading',
              'Remember to close all tags'
            ],
            solution: `<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Welcome to My Website</h1>\n</body>\n</html>`
          }
        }
      ]
    },
    {
      id: 'python-intro',
      title: 'Python for Beginners',
      description: 'Start your programming journey with Python',
      level: 'beginner',
      duration: '5 weeks',
      icon: '🐍',
      color: 'from-green-400 to-blue-600',
      lessons: [
        {
          id: 'python-variables',
          title: 'Python Variables',
          content: 'Learn about variables in Python...',
          order: 1,
          duration: '15 min',
          exercise: {
            id: 'py-variables-1',
            type: 'code',
            question: 'Create a variable called "age" and assign your age to it as a number.',
            initialCode: `# Create your variable here`,
            correctAnswer: 'age =',
            hints: [
              'Python variables don\'t need keywords like let or const',
              'Just use the variable name and equals sign',
              'Numbers don\'t need quotes'
            ],
            solution: `age = 25`
          }
        }
      ]
    },
    {
      id: 'react-basics',
      title: 'React Basics',
      description: 'Build interactive UIs with components, props, and state',
      level: 'beginner',
      duration: '4 weeks',
      icon: '⚛️',
      color: 'from-sky-400 to-blue-600',
      lessons: [
        {
          id: 'react-components',
          title: 'Components & JSX',
          content: '<p>Learn how to build reusable components and write JSX.</p>',
          order: 1,
          duration: '20 min',
          exercise: {
            id: 'react-components-1',
            type: 'code',
            question: 'Create a React component named Greeting that renders “Hello, React!”.',
            initialCode: `// Write your component here\n`,
            correctAnswer: 'function Greeting',
            hints: [
              'Use a function component',
              'Return a single root element',
              'Export your component if needed'
            ],
            solution: `function Greeting() {\n  return <div>Hello, React!</div>;\n}`
          }
        },
        {
          id: 'react-state',
          title: 'State & Events',
          content: '<p>Manage interactive state with useState and event handlers.</p>',
          order: 2,
          duration: '25 min',
          exercise: {
            id: 'react-state-1',
            type: 'code',
            question: 'Create a counter component with a button that increments the count.',
            initialCode: `// Counter component\n`,
            correctAnswer: 'useState',
            hints: ['Import useState', 'Initialize count to 0', 'Update state on click'],
            solution: `import { useState } from 'react';\nfunction Counter(){\n  const [count, setCount] = useState(0);\n  return <button onClick={()=>setCount(count+1)}>Count: {count}</button>;\n}`
          }
        }
      ]
    },
    {
      id: 'typescript-essentials',
      title: 'TypeScript Essentials',
      description: 'Add strong typing to your JavaScript for safer code',
      level: 'intermediate',
      duration: '3 weeks',
      icon: '🟦',
      color: 'from-blue-500 to-indigo-700',
      lessons: [
        {
          id: 'ts-types',
          title: 'Basic Types',
          content: '<p>Learn primitives, arrays, and object types in TypeScript.</p>',
          order: 1,
          duration: '20 min',
          exercise: {
            id: 'ts-types-1',
            type: 'code',
            question: 'Define an interface User with name (string) and age (number).',
            initialCode: `// Define your interface\n`,
            correctAnswer: 'interface User',
            hints: ['Use interface keyword', 'Annotate property types'],
            solution: `interface User {\n  name: string;\n  age: number;\n}`
          }
        },
        {
          id: 'ts-functions',
          title: 'Functions & Generics',
          content: '<p>Type functions and create reusable generic utilities.</p>',
          order: 2,
          duration: '25 min',
          exercise: {
            id: 'ts-generics-1',
            type: 'code',
            question: 'Write a generic identity<T> function that returns its argument.',
            initialCode: `// identity function\n`,
            correctAnswer: 'function identity',
            hints: ['Use a type parameter <T>', 'Return the input'],
            solution: `function identity<T>(value: T): T {\n  return value;\n}`
          }
        }
      ]
    },
    {
      id: 'algorithms-data-structures',
      title: 'Algorithms & Data Structures',
      description: 'Core problem-solving patterns with arrays, stacks, and maps',
      level: 'intermediate',
      duration: '4 weeks',
      icon: '🧠',
      color: 'from-emerald-400 to-teal-600',
      lessons: [
        {
          id: 'two-sum',
          title: 'Two Sum Pattern',
          content: '<p>Use a hash map to find pairs efficiently.</p>',
          order: 1,
          duration: '25 min',
          exercise: {
            id: 'algo-two-sum-1',
            type: 'code',
            question: 'Implement twoSum(nums, target) returning indices of the two numbers.',
            initialCode: `// twoSum implementation\n`,
            correctAnswer: 'return',
            hints: ['Use a map to store seen values', 'Check complement'],
            solution: `function twoSum(nums, target){\n  const map = new Map();\n  for(let i=0;i<nums.length;i++){\n    const n = nums[i];\n    const j = map.get(target - n);\n    if(j !== undefined) return [j, i];\n    map.set(n, i);\n  }\n}`
          }
        }
      ]
    }
  ];