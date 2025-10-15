
import React from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import { useProgress } from "@/contexts/ProgressContext";
import Animated, { FadeInDown } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen() {
  const { progress, badges, resetProgress } = useProgress();

  const totalQuestions = Object.values(progress).reduce((sum, p) => sum + p.totalQuestions, 0);
  const totalCorrect = Object.values(progress).reduce((sum, p) => sum + p.correctAnswers, 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const earnedBadges = badges.filter(b => b.earned);

  const topicIcons: Record<string, string> = {
    addition: 'plus.circle.fill',
    subtraction: 'minus.circle.fill',
    multiplication: 'xmark.circle.fill',
    division: 'divide.circle.fill',
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          Platform.OS !== 'ios' && styles.contentContainerWithTabBar
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[colors.primary, colors.secondary]}
              style={styles.avatarGradient}
            >
              <Text style={styles.avatarEmoji}>🎓</Text>
            </LinearGradient>
          </View>
          <Text style={styles.name}>Math Champion</Text>
          <Text style={styles.subtitle}>Keep learning and growing!</Text>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.sectionTitle}>Overall Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalQuestions}</Text>
              <Text style={styles.statLabel}>Questions</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalCorrect}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{accuracy}%</Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Topic Progress</Text>
          {Object.entries(progress).map(([topic, data], index) => (
            <Animated.View
              key={topic}
              entering={FadeInDown.delay(index * 100).springify()}
            >
              <View style={styles.topicCard}>
                <View style={styles.topicHeader}>
                  <View style={styles.topicIconContainer}>
                    <IconSymbol 
                      name={topicIcons[topic] as any} 
                      size={32} 
                      color={colors.primary} 
                    />
                  </View>
                  <View style={styles.topicInfo}>
                    <Text style={styles.topicName}>
                      {topic.charAt(0).toUpperCase() + topic.slice(1)}
                    </Text>
                    <Text style={styles.topicStats}>
                      Level {data.level} • {data.totalQuestions} questions
                    </Text>
                  </View>
                  <View style={styles.scoreContainer}>
                    <Text style={styles.scoreValue}>{data.score}</Text>
                    <Text style={styles.scoreLabel}>pts</Text>
                  </View>
                </View>
                <View style={styles.progressBarContainer}>
                  <View 
                    style={[
                      styles.progressBar, 
                      { 
                        width: `${data.totalQuestions > 0 ? (data.correctAnswers / data.totalQuestions) * 100 : 0}%` 
                      }
                    ]} 
                  />
                </View>
              </View>
            </Animated.View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Badges ({earnedBadges.length}/{badges.length})</Text>
          <View style={styles.badgesGrid}>
            {badges.map((badge, index) => (
              <Animated.View
                key={badge.id}
                entering={FadeInDown.delay(index * 50).springify()}
              >
                <View style={[
                  styles.badgeCard,
                  !badge.earned && styles.badgeCardLocked
                ]}>
                  <Text style={styles.badgeIcon}>{badge.icon}</Text>
                  <Text style={[
                    styles.badgeName,
                    !badge.earned && styles.badgeNameLocked
                  ]}>
                    {badge.name}
                  </Text>
                  <Text style={[
                    styles.badgeDescription,
                    !badge.earned && styles.badgeDescriptionLocked
                  ]}>
                    {badge.description}
                  </Text>
                  {badge.earned && (
                    <View style={styles.earnedBadge}>
                      <IconSymbol name="checkmark.circle.fill" size={20} color={colors.highlight} />
                    </View>
                  )}
                </View>
              </Animated.View>
            ))}
          </View>
        </View>

        <Pressable
          onPress={resetProgress}
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetButtonPressed
          ]}
        >
          <Text style={styles.resetButtonText}>Reset Progress</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  contentContainerWithTabBar: {
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 50,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  statsCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  topicCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
    elevation: 2,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  topicIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  topicInfo: {
    flex: 1,
  },
  topicName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  topicStats: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  scoreLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: colors.background,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 4,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  badgeCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
    elevation: 2,
    position: 'relative',
  },
  badgeCardLocked: {
    opacity: 0.5,
  },
  badgeIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  badgeNameLocked: {
    color: colors.textSecondary,
  },
  badgeDescription: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  badgeDescriptionLocked: {
    color: colors.textSecondary,
  },
  earnedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  resetButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  resetButtonPressed: {
    opacity: 0.7,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
