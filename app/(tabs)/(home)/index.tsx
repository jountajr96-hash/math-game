
import React from "react";
import { Stack, useRouter } from "expo-router";
import { ScrollView, Pressable, StyleSheet, View, Text, Platform } from "react-native";
import { IconSymbol } from "@/components/IconSymbol";
import { useTheme } from "@react-navigation/native";
import { colors } from "@/styles/commonStyles";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";

interface MathTopic {
  id: string;
  title: string;
  description: string;
  route: string;
  icon: string;
  gradient: string[];
  symbol: string;
}

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();

  const mathTopics: MathTopic[] = [
    {
      id: 'addition',
      title: 'Addition',
      description: 'Learn to add numbers together',
      route: '/additionGame',
      icon: 'plus',
      gradient: [colors.primary, colors.secondary],
      symbol: '+',
    },
    {
      id: 'subtraction',
      title: 'Subtraction',
      description: 'Practice taking numbers away',
      route: '/subtractionGame',
      icon: 'minus',
      gradient: [colors.secondary, colors.accent],
      symbol: '−',
    },
    {
      id: 'multiplication',
      title: 'Multiplication',
      description: 'Master times tables',
      route: '/multiplicationGame',
      icon: 'xmark',
      gradient: [colors.accent, colors.primary],
      symbol: '×',
    },
    {
      id: 'division',
      title: 'Division',
      description: 'Learn to divide numbers',
      route: '/divisionGame',
      icon: 'minus',
      gradient: [colors.highlight, colors.primary],
      symbol: '÷',
    },
  ];

  const handleTopicPress = (route: string) => {
    console.log('Navigating to:', route);
    router.push(route as any);
  };

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: "Math Adventures",
            headerLargeTitle: true,
          }}
        />
      )}
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            Platform.OS !== 'ios' && styles.scrollContentWithTabBar
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.titleText}>Math Adventures! 🎓</Text>
            <Text style={styles.subtitleText}>Choose a topic to start learning</Text>
          </View>

          <View style={styles.topicsContainer}>
            {mathTopics.map((topic, index) => (
              <Animated.View
                key={topic.id}
                entering={FadeInDown.delay(index * 100).springify()}
              >
                <Pressable
                  onPress={() => handleTopicPress(topic.route)}
                  style={({ pressed }) => [
                    styles.topicCard,
                    pressed && styles.topicCardPressed,
                  ]}
                >
                  <LinearGradient
                    colors={topic.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientCard}
                  >
                    <View style={styles.iconContainer}>
                      <View style={styles.symbolCircle}>
                        <Text style={styles.symbolText}>{topic.symbol}</Text>
                      </View>
                    </View>
                    <View style={styles.topicContent}>
                      <Text style={styles.topicTitle}>{topic.title}</Text>
                      <Text style={styles.topicDescription}>{topic.description}</Text>
                    </View>
                    <IconSymbol name="chevron.right" size={24} color="#FFFFFF" />
                  </LinearGradient>
                </Pressable>
              </Animated.View>
            ))}
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  scrollContentWithTabBar: {
    paddingBottom: 100,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  titleText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 8,
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  topicsContainer: {
    gap: 16,
  },
  topicCard: {
    borderRadius: 20,
    overflow: 'hidden',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
    elevation: 4,
  },
  topicCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  gradientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    minHeight: 100,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  symbolCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbolText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  topicContent: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  topicDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
});
