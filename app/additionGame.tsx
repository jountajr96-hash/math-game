
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { IconSymbol } from '@/components/IconSymbol';
import { colors } from '@/styles/commonStyles';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeOut, BounceIn, ZoomIn } from 'react-native-reanimated';
import { useProgress } from '@/contexts/ProgressContext';

export default function AdditionGame() {
  const router = useRouter();
  const { updateProgress, getTopicProgress } = useProgress();
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const topicProgress = getTopicProgress('addition');

  useEffect(() => {
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    const level = topicProgress.level;
    const maxNumber = Math.min(10 + (level * 5), 50);
    
    const n1 = Math.floor(Math.random() * maxNumber) + 1;
    const n2 = Math.floor(Math.random() * maxNumber) + 1;
    const correctAnswer = n1 + n2;

    setNum1(n1);
    setNum2(n2);

    // Generate options
    const opts = [correctAnswer];
    while (opts.length < 4) {
      const wrongAnswer = correctAnswer + Math.floor(Math.random() * 20) - 10;
      if (wrongAnswer > 0 && !opts.includes(wrongAnswer)) {
        opts.push(wrongAnswer);
      }
    }

    // Shuffle options
    setOptions(opts.sort(() => Math.random() - 0.5));
    setFeedback(null);
  };

  const handleAnswer = (selectedAnswer: number) => {
    const correctAnswer = num1 + num2;
    const isCorrect = selectedAnswer === correctAnswer;

    setFeedback(isCorrect ? 'correct' : 'incorrect');
    updateProgress('addition', isCorrect);

    if (isCorrect) {
      setScore(score + 1);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 1000);
    }

    setQuestionsAnswered(questionsAnswered + 1);

    setTimeout(() => {
      generateQuestion();
    }, 1500);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Addition Game',
          headerBackTitle: 'Back',
        }}
      />
      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        style={styles.container}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color="#FFFFFF" />
            <Text style={styles.backText}>Back</Text>
          </Pressable>
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Score</Text>
              <Text style={styles.statValue}>{score}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Level</Text>
              <Text style={styles.statValue}>{topicProgress.level}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Questions</Text>
              <Text style={styles.statValue}>{questionsAnswered}</Text>
            </View>
          </View>
        </View>

        <View style={styles.gameContainer}>
          <Animated.View entering={FadeIn} style={styles.questionCard}>
            <Text style={styles.questionText}>What is</Text>
            <View style={styles.problemContainer}>
              <Text style={styles.numberText}>{num1}</Text>
              <Text style={styles.operatorText}>+</Text>
              <Text style={styles.numberText}>{num2}</Text>
              <Text style={styles.operatorText}>=</Text>
              <Text style={styles.questionMark}>?</Text>
            </View>
          </Animated.View>

          <View style={styles.optionsContainer}>
            {options.map((option, index) => (
              <Animated.View
                key={`${option}-${index}`}
                entering={BounceIn.delay(index * 100)}
              >
                <Pressable
                  onPress={() => handleAnswer(option)}
                  disabled={feedback !== null}
                  style={({ pressed }) => [
                    styles.optionButton,
                    pressed && styles.optionButtonPressed,
                    feedback === 'correct' && option === num1 + num2 && styles.correctOption,
                    feedback === 'incorrect' && option === num1 + num2 && styles.correctOption,
                  ]}
                >
                  <Text style={styles.optionText}>{option}</Text>
                </Pressable>
              </Animated.View>
            ))}
          </View>

          {feedback && (
            <Animated.View
              entering={ZoomIn}
              exiting={FadeOut}
              style={[
                styles.feedbackContainer,
                feedback === 'correct' ? styles.correctFeedback : styles.incorrectFeedback,
              ]}
            >
              <Text style={styles.feedbackText}>
                {feedback === 'correct' ? '🎉 Correct!' : '❌ Try again!'}
              </Text>
            </Animated.View>
          )}

          {showCelebration && (
            <Animated.View entering={ZoomIn} exiting={FadeOut} style={styles.celebration}>
              <Text style={styles.celebrationText}>⭐</Text>
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  gameContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  questionCard: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    marginBottom: 40,
    boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.15)',
    elevation: 8,
  },
  questionText: {
    fontSize: 20,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  problemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  numberText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
  },
  operatorText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  questionMark: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.accent,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  optionButton: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  optionButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  optionText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  correctOption: {
    backgroundColor: colors.highlight,
  },
  feedbackContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -100 }, { translateY: -50 }],
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 20,
    width: 200,
    alignItems: 'center',
  },
  correctFeedback: {
    backgroundColor: colors.highlight,
  },
  incorrectFeedback: {
    backgroundColor: colors.primary,
  },
  feedbackText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  celebration: {
    position: 'absolute',
    top: '30%',
    left: '50%',
    transform: [{ translateX: -50 }],
  },
  celebrationText: {
    fontSize: 100,
  },
});
