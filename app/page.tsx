// app/page.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { realCourses } from '@/lib/courses';
import { auth } from '@/lib/auth';

export default function HomePage() {
  const [showDemo, setShowDemo] = useState(false);
  const [demoCode, setDemoCode] = useState('const greeting = "Hello, World!";\nconsole.log(greeting);');
  const [demoOutput, setDemoOutput] = useState('');
  const [iframeHtml, setIframeHtml] = useState('');
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const router = useRouter();
  const user = auth.getCurrentUser();

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data && event.data.source === 'home-demo') {
        if (event.data.type === 'log') {
          setDemoOutput(prev => prev + event.data.payload + '\n');
        } else if (event.data.type === 'clear') {
          setDemoOutput('');
        }
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const runDemoCode = () => {
    setDemoOutput('');
    const html = `<!DOCTYPE html><html><head><meta charset=\"utf-8\"/></head><body>
<script>
  (function(){
    const send = (type, payload) => parent.postMessage({ source: 'home-demo', type, payload }, '*');
    const originalLog = console.log;
    console.log = function(){
      try { send('log', Array.from(arguments).map(a => typeof a==='object' ? JSON.stringify(a) : String(a)).join(' ')); } catch(e) {}
      originalLog.apply(console, arguments);
    };
    try {
      ${demoCode.replace(/<\\\//g, '<\\\\/')} 
    } catch (e) {
      send('log', 'Error: ' + (e && e.message ? e.message : String(e)));
    }
  })();
<\\/script>
</body></html>`;
    setIframeHtml(html);
  };

  const handleGetStarted = () => {
    if (user) {
      router.push('/courses');
    } else {
      router.push('/signup');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center relative">
        <div className="absolute inset-0 -z-10">
          <div className="hero-blob hero-blob--blue w-72 h-72 rounded-full absolute -top-10 -left-10"></div>
          <div className="hero-blob hero-blob--violet w-96 h-96 rounded-full absolute -bottom-20 right-10"></div>
          <div className="hero-blob hero-blob--pink w-60 h-60 rounded-full absolute top-20 right-1/3"></div>
        </div>
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white shadow-sm border text-sm text-gray-600 mb-4">
          <span className="mr-2">✨</span> Interactive learning, real results
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Learn to Code with <span className="gradient-text">Interactive Exercises</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Master programming through hands-on practice with instant feedback and AI-powered hints.
        </p>
        <div className="flex gap-4 justify-center">
          <button onClick={handleGetStarted} className="btn-primary text-lg">
            {user ? 'Continue Learning' : 'Get Started Free'}
          </button>
          <button onClick={() => setShowDemo(true)} className="btn-secondary text-lg">
            Live Demo
          </button>
        </div>

        {/* Trust/Stats */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-sm text-gray-700">
          <div className="card p-4">
            <div className="font-semibold text-gray-900">10k+</div>
            Learners
          </div>
          <div className="card p-4">
            <div className="font-semibold text-gray-900">150+</div>
            Interactive Lessons
          </div>
          <div className="card p-4">
            <div className="font-semibold text-gray-900">4.8/5</div>
            Average Rating
          </div>
          <div className="card p-4">
            <div className="font-semibold text-gray-900">AI</div>
            Powered Hints
          </div>
        </div>
      </section>

      {/* Live Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold">🚀 Live Code Demo</h2>
              <button 
                onClick={() => setShowDemo(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <p className="text-gray-600">
                Try our interactive code editor. Write JavaScript code and see instant results!
              </p>
              
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-800 text-white px-4 py-2">
                  <span className="font-mono text-sm">demo.js</span>
                </div>
                <textarea
                  value={demoCode}
                  onChange={(e) => setDemoCode(e.target.value)}
                  className="w-full h-48 font-mono text-sm p-4 border-0 focus:ring-0 bg-gray-900 text-green-400"
                  spellCheck="false"
                />
              </div>
              
              <button
                onClick={runDemoCode}
                className="btn-primary"
              >
                🚀 Run Code
              </button>
              
              <div className="bg-gray-900 text-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Output:</h4>
                <pre className="whitespace-pre-wrap font-mono text-sm max-h-64 overflow-auto">{demoOutput || '// output will appear here'}</pre>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 border-t">
              <div className="flex justify-between items-center">
                <p className="text-gray-600">
                  Ready to start learning? Join thousands of students!
                </p>
                <button 
                  onClick={handleGetStarted}
                  className="btn-primary"
                >
                  {user ? 'Go to Courses' : 'Sign Up Free'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Hidden sandbox iframe for live demo */}
      <iframe ref={iframeRef} sandbox="allow-scripts" className="hidden" srcDoc={iframeHtml} />

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Learn With Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Instant Feedback</h3>
            <p className="text-gray-600">
              Get real-time validation of your code and immediate hints when you're stuck.
            </p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Hands-on Practice</h3>
            <p className="text-gray-600">
              Learn by doing with interactive coding exercises and real-world projects.
            </p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
            <p className="text-gray-600">
              Monitor your learning journey with detailed progress analytics and achievements.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Popular Courses
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {realCourses.map((course) => (
            <div key={course.id} className="card overflow-hidden">
              <div className={`bg-gradient-to-r ${course.color} p-6`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{course.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{course.title}</h3>
                    <p className="text-blue-100 text-sm">{course.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {course.duration}
                  </span>
                  <span className="capitalize px-2 py-1 bg-gray-100 rounded-full text-xs">
                    {course.level}
                  </span>
                </div>
                
                <div className="space-y-2 mb-6">
                  {course.lessons.slice(0, 3).map((lesson) => (
                    <div key={lesson.id} className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{lesson.title}</span>
                    </div>
                  ))}
                  {course.lessons.length > 3 && (
                    <div className="text-sm text-gray-500">
                      +{course.lessons.length - 3} more lessons
                    </div>
                  )}
                </div>

                <Link 
                  href={`/courses/${course.id}/lessons/${course.lessons[0]?.id ?? ''}`}
                  className="btn-primary block w-full text-center"
                >
                  Start Learning
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          What learners say
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map((i) => (
            <div key={i} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-200" />
                <div>
                  <div className="font-semibold">Student {i}</div>
                  <div className="text-xs text-gray-500">Software Engineer</div>
                </div>
              </div>
              <p className="text-gray-700">
                “This platform made learning to code actually fun. The instant feedback and hints are invaluable.”
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are building their coding skills with our interactive platform.
          </p>
          <button 
            onClick={handleGetStarted}
            className="btn-secondary bg-white text-blue-600 text-lg"
          >
            {user ? 'Continue Learning' : 'Get Started Free'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold">LearnPlatform</h3>
              <p className="text-gray-400">Interactive coding education</p>
            </div>
            <div className="flex gap-6">
              <Link href="/courses" className="text-gray-400 hover:text-white">
                Courses
              </Link>
              <Link href="/login" className="text-gray-400 hover:text-white">
                Sign In
              </Link>
              <Link href="/signup" className="text-gray-400 hover:text-white">
                Sign Up
              </Link>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LearnPlatform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}