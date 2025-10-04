// components/QuizComponent.tsx
'use client';

import { useState } from 'react';

interface QuizProps {
  exerciseId: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export default function QuizComponent({ exerciseId, question, options, correctAnswer }: QuizProps) {
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const checkAnswer = () => {
    setShowFeedback(true);
  };

  const isCorrect = selectedAnswer === correctAnswer;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{question}</h3>
      
      <div className="space-y-2">
        {options.map((option, index) => (
          <label key={index} className="flex items-center space-x-2">
            <input
              type="radio"
              name="quiz-answer"
              value={option}
              checked={selectedAnswer === option}
              onChange={(e) => setSelectedAnswer(e.target.value)}
              className="w-4 h-4"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      
      <button
        onClick={checkAnswer}
        disabled={!selectedAnswer}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
      >
        Check Answer
      </button>
      
      {showFeedback && (
        <div className={`p-4 rounded ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {isCorrect ? '✅ Correct! Well done!' : '❌ Incorrect. Try again!'}
        </div>
      )}
    </div>
  );
}