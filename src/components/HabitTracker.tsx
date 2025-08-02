'use client';

import { useState, useEffect } from 'react';

interface Habit {
  id: string;
  name: string;
  streak: number;
  completed: boolean;
  lastCompleted: string;
}

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('pocket-mentor-habits');
    if (saved) {
      setHabits(JSON.parse(saved));
    }
  }, []);

  const saveHabits = (updatedHabits: Habit[]) => {
    setHabits(updatedHabits);
    localStorage.setItem('pocket-mentor-habits', JSON.stringify(updatedHabits));
  };

  const addHabit = () => {
    if (!newHabit.trim()) return;
    
    const habit: Habit = {
      id: Date.now().toString(),
      name: newHabit,
      streak: 0,
      completed: false,
      lastCompleted: ''
    };
    
    saveHabits([...habits, habit]);
    setNewHabit('');
  };

  const toggleHabit = (id: string) => {
    const today = new Date().toDateString();
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        const wasCompletedToday = habit.lastCompleted === today;
        return {
          ...habit,
          completed: !wasCompletedToday,
          streak: wasCompletedToday ? habit.streak - 1 : habit.streak + 1,
          lastCompleted: wasCompletedToday ? '' : today
        };
      }
      return habit;
    });
    saveHabits(updatedHabits);
  };

  const deleteHabit = (id: string) => {
    saveHabits(habits.filter(habit => habit.id !== id));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Habit Tracker</h2>
      
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Add a new habit..."
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          onKeyPress={(e) => e.key === 'Enter' && addHabit()}
        />
        <button
          onClick={addHabit}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Add
        </button>
      </div>

      <div className="space-y-3">
        {habits.map(habit => {
          const isCompletedToday = habit.lastCompleted === new Date().toDateString();
          return (
            <div key={habit.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    isCompletedToday 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : 'border-gray-300 dark:border-gray-500'
                  }`}
                >
                  {isCompletedToday && '✓'}
                </button>
                <div>
                  <h3 className="font-medium text-gray-800 dark:text-white">{habit.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {habit.streak} day streak
                  </p>
                </div>
              </div>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>

      {habits.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          No habits yet. Add one to get started!
        </p>
      )}
    </div>
  );
}