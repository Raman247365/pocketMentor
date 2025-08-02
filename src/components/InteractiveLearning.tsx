'use client';

import { useState, useEffect } from 'react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Lesson {
  id: number;
  title: string;
  content: string;
  category: string;
}

const InteractiveLearning = () => {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState<'quiz' | 'lesson'>('quiz');

  const sampleQuestions: Question[] = [
    {
      id: 1,
      question: "What is the most effective way to build a new habit?",
      options: ["Do it for 21 days straight", "Start small and be consistent", "Set big goals", "Use willpower"],
      correct: 1,
      explanation: "Starting small and being consistent is more effective than relying on willpower or arbitrary timeframes."
    },
    {
      id: 2,
      question: "Which programming concept helps break down complex problems?",
      options: ["Loops", "Variables", "Functions", "Comments"],
      correct: 2,
      explanation: "Functions help break down complex problems into smaller, manageable pieces."
    }
  ];

  const sampleLessons: Lesson[] = [
    {
      id: 1,
      title: "The Power of Small Habits",
      content: "Small habits compound over time. A 1% improvement daily leads to 37x improvement over a year. Focus on consistency over intensity.",
      category: "Personal Growth"
    },
    {
      id: 2,
      title: "Problem-Solving Mindset",
      content: "Break problems into smaller parts. Ask 'What's the smallest step I can take?' This approach works in coding, life, and learning.",
      category: "Skills"
    }
  ];

  useEffect(() => {
    const savedScore = localStorage.getItem('learning-score');
    const savedTotal = localStorage.getItem('learning-total');
    if (savedScore) setScore(parseInt(savedScore));
    if (savedTotal) setTotalQuestions(parseInt(savedTotal));
  }, []);

  const startQuiz = () => {
    const randomQuestion = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
    setCurrentQuestion(randomQuestion);
    setSelectedAnswer(null);
    setShowResult(false);
    setMode('quiz');
  };

  const showLesson = () => {
    const randomLesson = sampleLessons[Math.floor(Math.random() * sampleLessons.length)];
    setCurrentLesson(randomLesson);
    setMode('lesson');
  };

  const handleAnswer = () => {
    if (selectedAnswer === null || !currentQuestion) return;
    
    setShowResult(true);
    const newTotal = totalQuestions + 1;
    setTotalQuestions(newTotal);
    
    if (selectedAnswer === currentQuestion.correct) {
      const newScore = score + 1;
      setScore(newScore);
      localStorage.setItem('learning-score', newScore.toString());
    }
    
    localStorage.setItem('learning-total', newTotal.toString());
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Interactive Learning</h2>
        <div className="text-sm text-gray-600">
          Score: {score}/{totalQuestions}
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={startQuiz}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Take Quiz
        </button>
        <button
          onClick={showLesson}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          Read Lesson
        </button>
      </div>

      {mode === 'quiz' && currentQuestion && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">{currentQuestion.question}</h3>
          
          <div className="space-y-2">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(index)}
                className={`w-full p-3 text-left rounded-lg border transition-colors ${
                  selectedAnswer === index
                    ? 'bg-blue-100 border-blue-500'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
                disabled={showResult}
              >
                {option}
              </button>
            ))}
          </div>

          {!showResult && (
            <button
              onClick={handleAnswer}
              disabled={selectedAnswer === null}
              className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 transition-colors"
            >
              Submit Answer
            </button>
          )}

          {showResult && (
            <div className={`p-4 rounded-lg ${
              selectedAnswer === currentQuestion.correct ? 'bg-green-100' : 'bg-red-100'
            }`}>
              <p className="font-semibold mb-2">
                {selectedAnswer === currentQuestion.correct ? '✅ Correct!' : '❌ Incorrect'}
              </p>
              <p className="text-gray-700">{currentQuestion.explanation}</p>
            </div>
          )}
        </div>
      )}

      {mode === 'lesson' && currentLesson && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-gray-800">{currentLesson.title}</h3>
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {currentLesson.category}
            </span>
          </div>
          <p className="text-gray-700 leading-relaxed">{currentLesson.content}</p>
        </div>
      )}
    </div>
  );
};

export default InteractiveLearning;