import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json();

    switch (type) {
      case 'coaching':
        return NextResponse.json({
          message: generateCoachingMessage(data.habits || []),
          tips: generateTips(data.category || 'general')
        });

      case 'quiz':
        return NextResponse.json({
          question: generateQuizQuestion(data.topic || 'productivity'),
          options: generateQuizOptions(),
          correctAnswer: 0
        });

      case 'lesson':
        return NextResponse.json({
          content: generateLessonContent(data.topic || 'habits'),
          duration: '5 min read'
        });

      default:
        return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

function generateCoachingMessage(habits: any[]) {
  const messages = [
    "Great progress on your habits! Keep building that momentum.",
    "Remember, consistency beats perfection. Small steps lead to big changes.",
    "You're developing strong habits. Focus on maintaining your streak!",
    "Every day you practice these habits, you're investing in your future self."
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function generateTips(category: string) {
  const tipsByCategory = {
    productivity: [
      "Use the 2-minute rule: if it takes less than 2 minutes, do it now",
      "Time-block your calendar for focused work sessions",
      "Start your day with your most important task"
    ],
    health: [
      "Drink a glass of water first thing in the morning",
      "Take a 5-minute walk every hour",
      "Prepare healthy snacks in advance"
    ],
    general: [
      "Focus on progress, not perfection",
      "Celebrate small wins along the way",
      "Build one habit at a time"
    ]
  };
  return tipsByCategory[category as keyof typeof tipsByCategory] || tipsByCategory.general;
}

function generateQuizQuestion(topic: string) {
  const questions = {
    productivity: "What is the most effective way to maintain focus during work?",
    habits: "How long does it typically take to form a new habit?",
    mindfulness: "What is the key benefit of daily meditation practice?"
  };
  return questions[topic as keyof typeof questions] || questions.productivity;
}

function generateQuizOptions() {
  return [
    "Eliminate all distractions and work in focused blocks",
    "Multitask to get more done",
    "Work longer hours without breaks",
    "Check emails constantly to stay updated"
  ];
}

function generateLessonContent(topic: string) {
  const lessons = {
    habits: "Habits are the compound interest of self-improvement. Small, consistent actions compound over time to create remarkable results. The key is to start small and be consistent rather than trying to make dramatic changes all at once.",
    productivity: "True productivity isn't about doing more things—it's about doing the right things efficiently. Focus on high-impact activities and eliminate or delegate low-value tasks.",
    mindfulness: "Mindfulness is the practice of being fully present in the moment. It helps reduce stress, improve focus, and increase overall well-being through regular practice."
  };
  return lessons[topic as keyof typeof lessons] || lessons.habits;
}