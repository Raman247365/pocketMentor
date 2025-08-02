'use client';

import { useState, useEffect } from 'react';

interface ProgressData {
  date: string;
  habitsCompleted: number;
  totalHabits: number;
}

export default function ProgressVisualization() {
  const [progressData, setProgressData] = useState<ProgressData[]>([]);
  const [totalStreak, setTotalStreak] = useState(0);

  useEffect(() => {
    // Get habits data
    const habitsData = localStorage.getItem('pocket-mentor-habits');
    const habits = habitsData ? JSON.parse(habitsData) : [];

    // Calculate total streak (average of all habit streaks)
    const avgStreak = habits.length > 0 
      ? Math.round(habits.reduce((sum: number, habit: any) => sum + habit.streak, 0) / habits.length)
      : 0;
    setTotalStreak(avgStreak);

    // Generate last 7 days progress data
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();
      
      const completedHabits = habits.filter((habit: any) => habit.lastCompleted === dateString).length;
      
      last7Days.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        habitsCompleted: completedHabits,
        totalHabits: habits.length
      });
    }
    
    setProgressData(last7Days);
  }, []);

  const getCompletionPercentage = (completed: number, total: number) => {
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const getStreakMessage = () => {
    if (totalStreak === 0) return "Start building your streak!";
    if (totalStreak < 7) return "Great start! Keep going!";
    if (totalStreak < 30) return "You're building momentum!";
    return "Amazing consistency! You're a habit master!";
  };

  const getStreakColor = () => {
    if (totalStreak === 0) return "text-gray-500";
    if (totalStreak < 7) return "text-yellow-500";
    if (totalStreak < 30) return "text-orange-500";
    return "text-green-500";
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Progress Overview</h2>
      
      {/* Streak Display */}
      <div className="text-center mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
        <div className={`text-4xl font-bold ${getStreakColor()}`}>
          {totalStreak}
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">Average Streak Days</p>
        <p className={`text-sm font-medium ${getStreakColor()}`}>
          {getStreakMessage()}
        </p>
      </div>

      {/* Weekly Progress Chart */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">Last 7 Days</h3>
        <div className="flex justify-between items-end h-32 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          {progressData.map((day, index) => {
            const percentage = getCompletionPercentage(day.habitsCompleted, day.totalHabits);
            const height = Math.max(percentage, 5); // Minimum height for visibility
            
            return (
              <div key={index} className="flex flex-col items-center">
                <div 
                  className="bg-blue-500 rounded-t-sm w-8 transition-all duration-300 hover:bg-blue-600"
                  style={{ height: `${height}%` }}
                  title={`${day.habitsCompleted}/${day.totalHabits} habits completed`}
                />
                <span className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  {day.date}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {progressData.reduce((sum, day) => sum + day.habitsCompleted, 0)}
          </div>
          <p className="text-sm text-blue-800 dark:text-blue-300">Habits Completed This Week</p>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {progressData.length > 0 
              ? Math.round(progressData.reduce((sum, day) => sum + getCompletionPercentage(day.habitsCompleted, day.totalHabits), 0) / progressData.length)
              : 0}%
          </div>
          <p className="text-sm text-green-800 dark:text-green-300">Average Completion Rate</p>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
        <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">💡 Insight</h4>
        <p className="text-yellow-700 dark:text-yellow-300 text-sm">
          {totalStreak > 0 
            ? `You're doing great! Your consistency is paying off. Try to maintain this momentum.`
            : `Start small and be consistent. Even completing one habit daily can build powerful momentum.`
          }
        </p>
      </div>
    </div>
  );
}