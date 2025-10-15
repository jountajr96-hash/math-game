
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Stack, router } from "expo-router";
import "react-native-reanimated";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useColorScheme, View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { WidgetProvider } from "@/contexts/WidgetContext";
import { ProgressProvider } from "@/contexts/ProgressContext";
import { Button } from "@/components/button";
import React, { useEffect, useState } from "react";
import { useNetworkState } from "expo-network";
import { SystemBars } from "react-native-edge-to-edge";
import {
  DarkTheme,
  DefaultTheme,
  Theme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { colors } from "@/styles/commonStyles";

SplashScreen.preventAutoHideAsync();

function LoadingScreen() {
  return (
    <Animated.View 
      style={styles.loadingContainer}
      entering={FadeIn}
      exiting={FadeOut}
    >
      <LinearGradient
        colors={[colors.primary, colors.secondary, colors.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.loadingGradient}
      >
        <View style={styles.loadingContent}>
          <Text style={styles.loadingTitle}>Math Adventures</Text>
          <Text style={styles.loadingEmoji}>🎓✨</Text>
          <Text style={styles.loadingSubtitle}>Loading your learning journey...</Text>
          <ActivityIndicator size="large" color="#FFFFFF" style={styles.loadingSpinner} />
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Simulate loading time for a smooth experience
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        if (loaded) {
          setIsAppReady(true);
          await SplashScreen.hideAsync();
        }
      } catch (e) {
        console.warn('Error during app preparation:', e);
      }
    }

    prepare();
  }, [loaded]);

  const { isConnected } = useNetworkState();
  const colorScheme = useColorScheme();

  if (!loaded || !isAppReady) {
    return <LoadingScreen />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <WidgetProvider>
          <ProgressProvider>
            <SystemBars style="auto" />
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="additionGame" options={{ headerShown: false }} />
              <Stack.Screen name="subtractionGame" options={{ headerShown: false }} />
              <Stack.Screen name="multiplicationGame" options={{ headerShown: false }} />
              <Stack.Screen name="divisionGame" options={{ headerShown: false }} />
              <Stack.Screen
                name="modal"
                options={{
                  presentation: "modal",
                  title: "Modal",
                  headerRight: () => (
                    <Button onPress={() => router.back()}>Close</Button>
                  ),
                }}
              />
              <Stack.Screen
                name="formsheet"
                options={{
                  presentation: "formSheet",
                  sheetAllowedDetents: [0.5, 1],
                  sheetLargestUndimmedDetent: 0.5,
                  sheetGrabberVisible: true,
                  title: "Form Sheet",
                }}
              />
              <Stack.Screen
                name="transparent-modal"
                options={{
                  presentation: "transparentModal",
                  animation: "fade",
                  title: "Transparent Modal",
                }}
              />
            </Stack>
            <StatusBar style="auto" />
          </ProgressProvider>
        </WidgetProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  loadingGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    textAlign: 'center',
  },
  loadingEmoji: {
    fontSize: 64,
    marginBottom: 24,
  },
  loadingSubtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 32,
    textAlign: 'center',
  },
  loadingSpinner: {
    marginTop: 16,
  },
});
