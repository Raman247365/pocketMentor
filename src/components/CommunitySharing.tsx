'use client';

import { useState, useEffect } from 'react';

interface Achievement {
  id: string;
  type: 'streak' | 'goal' | 'learning';
  message: string;
  timestamp: Date;
  likes: number;
}

const CommunitySharing = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [newAchievement, setNewAchievement] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('community-achievements');
    if (saved) {
      const parsed = JSON.parse(saved);
      setAchievements(parsed.map((a: any) => ({
        ...a,
        timestamp: new Date(a.timestamp)
      })));
    } else {
      // Sample achievements
      const sampleAchievements: Achievement[] = [
        {
          id: '1',
          type: 'streak',
          message: 'Completed 7-day reading streak! 📚',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          likes: 5
        },
        {
          id: '2',
          type: 'goal',
          message: 'Finished my first coding project! 💻',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          likes: 12
        }
      ];
      setAchievements(sampleAchievements);
    }
  }, []);

  const shareAchievement = () => {
    if (!newAchievement.trim()) return;

    const achievement: Achievement = {
      id: Date.now().toString(),
      type: 'goal',
      message: newAchievement,
      timestamp: new Date(),
      likes: 0
    };

    const updated = [achievement, ...achievements];
    setAchievements(updated);
    localStorage.setItem('community-achievements', JSON.stringify(updated));
    setNewAchievement('');
  };

  const likeAchievement = (id: string) => {
    const updated = achievements.map(a => 
      a.id === id ? { ...a, likes: a.likes + 1 } : a
    );
    setAchievements(updated);
    localStorage.setItem('community-achievements', JSON.stringify(updated));
  };

  const getTypeIcon = (type: Achievement['type']) => {
    switch (type) {
      case 'streak': return '🔥';
      case 'goal': return '🎯';
      case 'learning': return '🧠';
      default: return '✨';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Community Sharing</h2>

      {/* Share Achievement */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Share Your Achievement</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={newAchievement}
            onChange={(e) => setNewAchievement(e.target.value)}
            placeholder="What did you accomplish today?"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && shareAchievement()}
          />
          <button
            onClick={shareAchievement}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Share
          </button>
        </div>
      </div>

      {/* Achievement Feed */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">Recent Achievements</h3>
        
        {achievements.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No achievements shared yet. Be the first!</p>
        ) : (
          achievements.map((achievement) => (
            <div key={achievement.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getTypeIcon(achievement.type)}</span>
                  <div>
                    <p className="text-gray-800 font-medium">{achievement.message}</p>
                    <p className="text-gray-500 text-sm mt-1">{formatTimeAgo(achievement.timestamp)}</p>
                  </div>
                </div>
                
                <button
                  onClick={() => likeAchievement(achievement.id)}
                  className="flex items-center gap-1 px-3 py-1 text-gray-600 hover:text-red-500 transition-colors"
                >
                  <span>❤️</span>
                  <span className="text-sm">{achievement.likes}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Inspiration Section */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">💡 Daily Inspiration</h3>
        <p className="text-gray-700 italic">
          "Success is the sum of small efforts repeated day in and day out." - Robert Collier
        </p>
      </div>
    </div>
  );
};

export default CommunitySharing;