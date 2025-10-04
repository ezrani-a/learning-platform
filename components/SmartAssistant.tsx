'use client';

import { useState } from 'react';

interface AssistantMessage {
  type: 'hint' | 'explanation' | 'warning';
  content: string;
  timestamp: Date;
}

export default function SmartAssistant({ code, exerciseId }: { code: string; exerciseId: string }) {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeCode = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const newMessages: AssistantMessage[] = [];
      
      // Basic code analysis
      if (code.includes('var ')) {
        newMessages.push({
          type: 'warning',
          content: 'Consider using `const` or `let` instead of `var` for better scoping.',
          timestamp: new Date()
        });
      }
      
      if (code.includes('console.log') && !code.includes('return')) {
        newMessages.push({
          type: 'hint',
          content: 'Remember to use `return` statements in functions to output values.',
          timestamp: new Date()
        });
      }
      
      if (code.length > 0 && code.split('\n').length < 3) {
        newMessages.push({
          type: 'explanation',
          content: 'Try breaking down the problem into smaller steps. What\'s the first thing you need to do?',
          timestamp: new Date()
        });
      }
      
      if (newMessages.length === 0) {
        newMessages.push({
          type: 'hint',
          content: 'Your code looks good so far! Try running it to see if it works as expected.',
          timestamp: new Date()
        });
      }
      
      setMessages(newMessages);
      setIsAnalyzing(false);
    }, 1500);
  };

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'hint': return '💡';
      case 'warning': return '⚠️';
      case 'explanation': return '📚';
      default: return 'ℹ️';
    }
  };

  const getMessageColor = (type: string) => {
    switch (type) {
      case 'hint': return 'border-yellow-200 bg-yellow-50';
      case 'warning': return 'border-orange-200 bg-orange-50';
      case 'explanation': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <span className="text-purple-500">🤖</span>
          Code Assistant
        </h3>
        <button
          onClick={analyzeCode}
          disabled={isAnalyzing || code.trim().length === 0}
          className="btn-primary text-sm py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <div className="flex items-center gap-2">
              <div className="loading-dots">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
              Analyzing...
            </div>
          ) : (
            'Get Help'
          )}
        </button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg border ${getMessageColor(message.type)} animate-slide-in`}
          >
            <div className="flex items-start space-x-3">
              <span className="text-lg">{getMessageIcon(message.type)}</span>
              <div className="flex-1">
                <p className="text-sm">{message.content}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {messages.length === 0 && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🤖</span>
            </div>
            <h4 className="font-semibold text-gray-700 mb-2">Smart Code Assistant</h4>
            <p className="text-sm text-gray-600">
              Write some code and click "Get Help" for personalized hints and suggestions!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}