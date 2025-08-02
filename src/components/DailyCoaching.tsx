'use client';

import { useState, useEffect } from 'react';

interface Goal {
  id: string;
  title: string;
  category: string;
}

const motivationalQuotes = [
  "The journey of a thousand miles begins with one step.",
  "Success is the sum of small efforts repeated day in and day out.",
  "Don't watch the clock; do what it does. Keep going.",
  "The only way to do great work is to love what you do.",
  "Believe you can and you're halfway there."
];

const dailyTasks = {
  'Learn Python': [
    'Complete one Python tutorial chapter',
    'Write 10 lines of Python code',
    'Practice Python syntax for 15 minutes',
    'Read Python documentation for 10 minutes'
  ],
  'Improve Fitness': [
    'Do 20 push-ups',
    'Take a 15-minute walk',
    'Drink 8 glasses of water',
    'Do 5 minutes of stretching'
  ],
  'Read More': [
    'Read 10 pages of a book',
    'Summarize what you read',
    'Find one new interesting fact',
    'Share a quote from your reading'
  ]
};

export default function DailyCoaching() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoal, setNewGoal] = useState('');
  const [todayQuote, setTodayQuote] = useState('');
  const [todayTasks, setTodayTasks] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('pocket-mentor-goals');
    if (saved) {
      setGoals(JSON.parse(saved));
    }

    // Set daily quote based on date
    const today = new Date().getDate();
    setTodayQuote(motivationalQuotes[today % motivationalQuotes.length]);

    // Generate daily tasks
    const savedGoals = saved ? JSON.parse(saved) : [];
    const tasks: string[] = [];
    savedGoals.forEach((goal: Goal) => {
      const goalTasks = dailyTasks[goal.title as keyof typeof dailyTasks] || ['Work on your goal for 15 minutes'];
      const randomTask = goalTasks[Math.floor(Math.random() * goalTasks.length)];
      tasks.push(`${goal.title}: ${randomTask}`);
    });
    setTodayTasks(tasks);
  }, []);

  const saveGoals = (updatedGoals: Goal[]) => {
    setGoals(updatedGoals);
    localStorage.setItem('pocket-mentor-goals', JSON.stringify(updatedGoals));
  };

  const addGoal = () => {
    if (!newGoal.trim()) return;
    
    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal,
      category: 'Personal'
    };
    
    const updatedGoals = [...goals, goal];
    saveGoals(updatedGoals);
    setNewGoal('');

    // Update tasks
    const goalTasks = dailyTasks[newGoal as keyof typeof dailyTasks] || ['Work on your goal for 15 minutes'];
    const randomTask = goalTasks[Math.floor(Math.random() * goalTasks.length)];
    setTodayTasks([...todayTasks, `${newGoal}: ${randomTask}`]);
  };

  const deleteGoal = (id: string) => {
    const goalToDelete = goals.find(g => g.id === id);
    const updatedGoals = goals.filter(goal => goal.id !== id);
    saveGoals(updatedGoals);
    
    if (goalToDelete) {
      setTodayTasks(todayTasks.filter(task => !task.startsWith(goalToDelete.title)));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Daily Coaching</h2>
      
      {/* Daily Quote */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Today's Inspiration</h3>
        <p className="text-blue-700 dark:text-blue-300 italic">"{todayQuote}"</p>
      </div>

      {/* Goals Management */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Your Goals</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            placeholder="Add a new goal..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            onKeyPress={(e) => e.key === 'Enter' && addGoal()}
          />
          <button
            onClick={addGoal}
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Add Goal
          </button>
        </div>

        <div className="space-y-2">
          {goals.map(goal => (
            <div key={goal.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span className="text-gray-800 dark:text-white">{goal.title}</span>
              <button
                onClick={() => deleteGoal(goal.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Tasks */}
      {todayTasks.length > 0 && (
        <div>
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Today's Tasks</h3>
          <div className="space-y-2">
            {todayTasks.map((task, index) => (
              <div key={index} className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-400">
                <p className="text-gray-800 dark:text-white">{task}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {goals.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          Add your first goal to get personalized daily coaching!
        </p>
      )}
    </div>
  );
}