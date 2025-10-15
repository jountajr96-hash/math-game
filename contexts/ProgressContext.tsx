
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type MathTopic = 'addition' | 'subtraction' | 'multiplication' | 'division';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface TopicProgress {
  topic: MathTopic;
  level: number;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
}

interface ProgressContextType {
  progress: Record<MathTopic, TopicProgress>;
  badges: Badge[];
  updateProgress: (topic: MathTopic, correct: boolean) => void;
  resetProgress: () => void;
  getTopicProgress: (topic: MathTopic) => TopicProgress;
}

const defaultProgress: Record<MathTopic, TopicProgress> = {
  addition: { topic: 'addition', level: 1, score: 0, totalQuestions: 0, correctAnswers: 0 },
  subtraction: { topic: 'subtraction', level: 1, score: 0, totalQuestions: 0, correctAnswers: 0 },
  multiplication: { topic: 'multiplication', level: 1, score: 0, totalQuestions: 0, correctAnswers: 0 },
  division: { topic: 'division', level: 1, score: 0, totalQuestions: 0, correctAnswers: 0 },
};

const initialBadges: Badge[] = [
  { id: 'first_steps', name: 'First Steps', description: 'Complete your first problem', icon: '🌟', earned: false },
  { id: 'addition_master', name: 'Addition Master', description: 'Complete 10 addition problems', icon: '➕', earned: false },
  { id: 'subtraction_star', name: 'Subtraction Star', description: 'Complete 10 subtraction problems', icon: '➖', earned: false },
  { id: 'multiplication_hero', name: 'Multiplication Hero', description: 'Complete 10 multiplication problems', icon: '✖️', earned: false },
  { id: 'division_champion', name: 'Division Champion', description: 'Complete 10 division problems', icon: '➗', earned: false },
  { id: 'perfect_score', name: 'Perfect Score', description: 'Get 10 correct answers in a row', icon: '💯', earned: false },
  { id: 'math_genius', name: 'Math Genius', description: 'Complete 50 problems total', icon: '🧠', earned: false },
  { id: 'level_up', name: 'Level Up', description: 'Reach level 5 in any topic', icon: '🚀', earned: false },
];

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [progress, setProgress] = useState<Record<MathTopic, TopicProgress>>(defaultProgress);
  const [badges, setBadges] = useState<Badge[]>(initialBadges);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const savedProgress = await AsyncStorage.getItem('mathProgress');
      const savedBadges = await AsyncStorage.getItem('mathBadges');
      const savedConsecutive = await AsyncStorage.getItem('consecutiveCorrect');
      
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
      if (savedBadges) {
        setBadges(JSON.parse(savedBadges));
      }
      if (savedConsecutive) {
        setConsecutiveCorrect(parseInt(savedConsecutive, 10));
      }
    } catch (error) {
      console.log('Error loading progress:', error);
    }
  };

  const saveProgress = async (newProgress: Record<MathTopic, TopicProgress>, newBadges: Badge[], consecutive: number) => {
    try {
      await AsyncStorage.setItem('mathProgress', JSON.stringify(newProgress));
      await AsyncStorage.setItem('mathBadges', JSON.stringify(newBadges));
      await AsyncStorage.setItem('consecutiveCorrect', consecutive.toString());
    } catch (error) {
      console.log('Error saving progress:', error);
    }
  };

  const checkAndAwardBadges = (
    newProgress: Record<MathTopic, TopicProgress>,
    currentBadges: Badge[],
    consecutive: number
  ): Badge[] => {
    const updatedBadges = [...currentBadges];
    let hasChanges = false;

    // First Steps badge
    const totalQuestions = Object.values(newProgress).reduce((sum, p) => sum + p.totalQuestions, 0);
    if (totalQuestions >= 1 && !updatedBadges.find(b => b.id === 'first_steps')?.earned) {
      const badge = updatedBadges.find(b => b.id === 'first_steps');
      if (badge) {
        badge.earned = true;
        badge.earnedDate = new Date().toISOString();
        hasChanges = true;
      }
    }

    // Topic-specific badges
    const topicBadges = [
      { id: 'addition_master', topic: 'addition' as MathTopic },
      { id: 'subtraction_star', topic: 'subtraction' as MathTopic },
      { id: 'multiplication_hero', topic: 'multiplication' as MathTopic },
      { id: 'division_champion', topic: 'division' as MathTopic },
    ];

    topicBadges.forEach(({ id, topic }) => {
      if (newProgress[topic].totalQuestions >= 10 && !updatedBadges.find(b => b.id === id)?.earned) {
        const badge = updatedBadges.find(b => b.id === id);
        if (badge) {
          badge.earned = true;
          badge.earnedDate = new Date().toISOString();
          hasChanges = true;
        }
      }
    });

    // Perfect Score badge
    if (consecutive >= 10 && !updatedBadges.find(b => b.id === 'perfect_score')?.earned) {
      const badge = updatedBadges.find(b => b.id === 'perfect_score');
      if (badge) {
        badge.earned = true;
        badge.earnedDate = new Date().toISOString();
        hasChanges = true;
      }
    }

    // Math Genius badge
    if (totalQuestions >= 50 && !updatedBadges.find(b => b.id === 'math_genius')?.earned) {
      const badge = updatedBadges.find(b => b.id === 'math_genius');
      if (badge) {
        badge.earned = true;
        badge.earnedDate = new Date().toISOString();
        hasChanges = true;
      }
    }

    // Level Up badge
    const hasLevel5 = Object.values(newProgress).some(p => p.level >= 5);
    if (hasLevel5 && !updatedBadges.find(b => b.id === 'level_up')?.earned) {
      const badge = updatedBadges.find(b => b.id === 'level_up');
      if (badge) {
        badge.earned = true;
        badge.earnedDate = new Date().toISOString();
        hasChanges = true;
      }
    }

    return hasChanges ? updatedBadges : currentBadges;
  };

  const updateProgress = (topic: MathTopic, correct: boolean) => {
    setProgress(prevProgress => {
      const topicProgress = { ...prevProgress[topic] };
      topicProgress.totalQuestions += 1;
      
      if (correct) {
        topicProgress.correctAnswers += 1;
        topicProgress.score += 10;
      }

      // Level up every 10 questions with 70% accuracy
      const accuracy = topicProgress.correctAnswers / topicProgress.totalQuestions;
      if (topicProgress.totalQuestions % 10 === 0 && accuracy >= 0.7) {
        topicProgress.level += 1;
      }

      const newProgress = { ...prevProgress, [topic]: topicProgress };
      
      // Update consecutive correct
      const newConsecutive = correct ? consecutiveCorrect + 1 : 0;
      setConsecutiveCorrect(newConsecutive);

      // Check and award badges
      const newBadges = checkAndAwardBadges(newProgress, badges, newConsecutive);
      setBadges(newBadges);

      saveProgress(newProgress, newBadges, newConsecutive);
      
      return newProgress;
    });
  };

  const resetProgress = async () => {
    setProgress(defaultProgress);
    setBadges(initialBadges);
    setConsecutiveCorrect(0);
    await AsyncStorage.removeItem('mathProgress');
    await AsyncStorage.removeItem('mathBadges');
    await AsyncStorage.removeItem('consecutiveCorrect');
  };

  const getTopicProgress = (topic: MathTopic): TopicProgress => {
    return progress[topic];
  };

  return (
    <ProgressContext.Provider value={{ progress, badges, updateProgress, resetProgress, getTopicProgress }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
