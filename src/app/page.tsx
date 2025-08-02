'use client';

import { useState } from 'react';
import HabitTracker from '../components/HabitTracker';
import DailyCoaching from '../components/DailyCoaching';
import ProgressVisualization from '../components/ProgressVisualization';
import InteractiveLearning from '../components/InteractiveLearning';
import CommunitySharing from '../components/CommunitySharing';

export default function Home() {
  const [activeTab, setActiveTab] = useState('habits');

  const tabs = [
    { id: 'habits', label: 'Habits', icon: '✅' },
    { id: 'coaching', label: 'Coaching', icon: '🎯' },
    { id: 'progress', label: 'Progress', icon: '📊' },
    { id: 'learning', label: 'Learning', icon: '🧠' },
    { id: 'community', label: 'Community', icon: '👥' }
  ];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'habits':
        return <HabitTracker />;
      case 'coaching':
        return <DailyCoaching />;
      case 'progress':
        return <ProgressVisualization />;
      case 'learning':
        return <InteractiveLearning />;
      case 'community':
        return <CommunitySharing />;
      default:
        return <HabitTracker />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">PM</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Pocket Mentor</h1>
                <p className="text-sm text-gray-600">Your AI-powered growth companion</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderActiveComponent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              Built with ❤️ for personal growth • 
              <span className="font-medium">"1,000 songs in your pocket"</span> for personal development
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
