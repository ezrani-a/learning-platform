// components/EnhancedCodeEditor.tsx
'use client';

import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { executeJavaScript } from '@/lib/code-execution';
import { auth } from '@/lib/auth';

interface EnhancedCodeEditorProps {
  exerciseId: string;
  initialCode: string;
  question: string;
  solution?: string;
}

export default function EnhancedCodeEditor({ 
  exerciseId, 
  initialCode, 
  question,
  solution 
}: EnhancedCodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [user] = useState(auth.getCurrentUser());

  useEffect(() => {
    // Load saved code from localStorage
    const savedCode = localStorage.getItem(`code-${exerciseId}`);
    if (savedCode) {
      setCode(savedCode);
    }
  }, [exerciseId]);

  const handleCodeChange = (value: string = '') => {
    setCode(value);
    localStorage.setItem(`code-${exerciseId}`, value);
  };

  const runCode = async () => {
    setIsLoading(true);
    setOutput('🔄 Running your code...');
    
    try {
      const result = await executeJavaScript(code);
      
      if (result.error) {
        setOutput(`❌ Error: ${result.error}`);
      } else {
        setOutput(result.output);
      }
    } catch (error) {
      setOutput(`❌ Unexpected error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const checkSolution = async () => {
    setIsLoading(true);
    setOutput('🔍 Checking your solution...');
    
    try {
      const result = await executeJavaScript(code);
      
      if (result.error) {
        setOutput(`❌ ${result.error}`);
      } else if (result.output.includes('✅')) {
        setOutput(`🎉 ${result.output}\n\n✨ Congratulations! You completed this exercise!`);
        
        // Update user progress
        if (user) {
          auth.updateUserProgress(exerciseId, code);
        }
      } else {
        setOutput(`❌ ${result.output}\n\n💡 Try again! Check the hints for guidance.`);
      }
    } catch (error) {
      setOutput(`❌ Check failed: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    localStorage.removeItem(`code-${exerciseId}`);
    setOutput('');
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">📝 Exercise:</h3>
        <p className="text-gray-700">{question}</p>
      </div>
      
      <div className="border rounded-lg overflow-hidden">
        <div className="bg-gray-800 text-white px-4 py-2 flex justify-between items-center">
          <span className="font-mono text-sm">editor.js</span>
          <button
            onClick={resetCode}
            className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-gray-600"
          >
            Reset Code
          </button>
        </div>
        <Editor
          height="400px"
          defaultLanguage="javascript"
          value={code}
          onChange={handleCodeChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
      
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={runCode}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 font-medium flex items-center gap-2"
        >
          <span>🚀</span> Run Code
        </button>
        
        <button
          onClick={checkSolution}
          disabled={isLoading}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400 font-medium flex items-center gap-2"
        >
          <span>✅</span> Check Solution
        </button>
        
        {solution && (
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium flex items-center gap-2"
          >
            <span>💡</span> {showSolution ? 'Hide Solution' : 'Show Solution'}
          </button>
        )}
      </div>

      {showSolution && solution && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-semibold text-purple-800 mb-2">Solution:</h4>
          <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
            {solution}
          </pre>
        </div>
      )}
      
      {output && (
        <div className="bg-gray-900 text-white p-4 rounded-lg">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <span>📤</span> Output:
          </h4>
          <pre className="whitespace-pre-wrap font-mono text-sm">{output}</pre>
        </div>
      )}
    </div>
  );
}