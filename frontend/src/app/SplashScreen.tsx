import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';

// =============================================
// CONSTANTS
// =============================================

const COLORS = {
  primary: '#2563EB',
  secondary: '#1E40AF',
  background: '#FFFFFF',
  lightBackground: '#F8FAFC',
  textDark: '#1E293B',
  textMedium: '#64748B',
  textLight: '#94A3B8',
  accent: '#DBEAFE',
  success: '#22C55E',
  divider: '#E2E8F0',
  shadow: 'rgba(37, 99, 235, 0.08)',
  white: '#FFFFFF',
};

const TYPOGRAPHY = {
  appName: {
    fontSize: 36,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.3,
  },
  loadingText: {
    fontSize: 13,
    fontWeight: '400' as const,
    letterSpacing: 0.2,
  },
  version: {
    fontSize: 11,
    fontWeight: '400' as const,
    letterSpacing: 0.5,
  },
};

const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 56,
};

const ANIMATION = {
  duration: {
    fadeIn: 600,
    scale: 500,
    pulse: 800,
    textFade: 500,
  },
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
};

// =============================================
// LOADING MESSAGES
// =============================================

const LOADING_MESSAGES = [
  'Preparing your stay...',
  'Loading hotels...',
  'Checking availability...',
  'Almost ready...',
];

// =============================================
// MAIN COMPONENT
// =============================================

const SplashScreen: React.FC = () => {
  // Animation values
  const logoScale = useSharedValue(0.92);
  const logoOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const loadingOpacity = useSharedValue(0);
  const pulseOpacity = useSharedValue(0.4);

  // Loading state
  const [loadingMessageIndex, setLoadingMessageIndex] = React.useState(0);

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    // Logo fade & scale animation
    logoOpacity.value = withTiming(1, {
      duration: ANIMATION.duration.fadeIn,
      easing: ANIMATION.easing,
    });
    logoScale.value = withTiming(1, {
      duration: ANIMATION.duration.scale,
      easing: ANIMATION.easing,
    });

    // Title fade in (staggered)
    setTimeout(() => {
      titleOpacity.value = withTiming(1, {
        duration: ANIMATION.duration.textFade,
        easing: ANIMATION.easing,
      });
    }, 200);

    // Subtitle fade in (staggered)
    setTimeout(() => {
      subtitleOpacity.value = withTiming(1, {
        duration: ANIMATION.duration.textFade,
        easing: ANIMATION.easing,
      });
    }, 350);

    // Loading indicator fade in
    setTimeout(() => {
      loadingOpacity.value = withTiming(1, {
        duration: ANIMATION.duration.textFade,
        easing: ANIMATION.easing,
      });
    }, 500);

    // Pulse animation for loading indicator
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(1, {
          duration: ANIMATION.duration.pulse,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(0.4, {
          duration: ANIMATION.duration.pulse,
          easing: Easing.inOut(Easing.ease),
        })
      ),
      -1,
      true
    );

    // Rotate loading messages
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % LOADING_MESSAGES.length;
      setLoadingMessageIndex(messageIndex);
    }, 2500);

    return () => {
      clearInterval(messageInterval);
    };
  }, []);

  // =============================================
  // ANIMATED STYLES
  // =============================================

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const loadingAnimatedStyle = useAnimatedStyle(() => ({
    opacity: loadingOpacity.value,
  }));

  const pulseAnimatedStyle = useAnimatedStyle(() => ({
    opacity: pulseOpacity.value,
  }));

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
        translucent={false}
      />

      <View style={styles.container}>
        {/* =============================================
            TOP SECTION - Empty spacing for balance
            ============================================= */}
        <View style={styles.topSection} />

        {/* =============================================
            CENTER SECTION - Hero content
            ============================================= */}
        <View style={styles.centerSection}>
          {/* Logo Container */}
          <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
            <View style={styles.logoInner}>
              <Ionicons
                name="bed-outline"
                size={48}
                color={COLORS.primary}
              />
            </View>
          </Animated.View>

          {/* App Name */}
          <Animated.Text style={[styles.appName, titleAnimatedStyle]}>
            StayEase
          </Animated.Text>

          {/* Tagline */}
          <Animated.Text style={[styles.tagline, subtitleAnimatedStyle]}>
            Find Your Perfect Stay
          </Animated.Text>
        </View>

        {/* =============================================
            BOTTOM SECTION - Loading status
            ============================================= */}
        <View style={styles.bottomSection}>
          <Animated.View
            style={[styles.loadingContainer, loadingAnimatedStyle]}
          >
            {/* Loading Indicator with Pulse */}
            <Animated.View style={[styles.loadingIndicator, pulseAnimatedStyle]}>
              <ActivityIndicator
                size="small"
                color={COLORS.primary}
                animating={true}
              />
            </Animated.View>

            {/* Loading Text */}
            <Text style={styles.loadingText}>
              {LOADING_MESSAGES[loadingMessageIndex]}
            </Text>
          </Animated.View>

          {/* Version Text */}
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING['3xl'],
  },

  // =============================================
  // TOP SECTION
  // =============================================

  topSection: {
    flex: 1,
  },

  // =============================================
  // CENTER SECTION
  // =============================================

  centerSection: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoContainer: {
    marginBottom: SPACING['3xl'],
    // Shadow for iOS
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 1,
    shadowRadius: 24,
    // Elevation for Android
    elevation: 12,
  },

  logoInner: {
    width: 120,
    height: 120,
    borderRadius: 32,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    // Inner shadow effect through border
    borderWidth: 1,
    borderColor: COLORS.divider,
    // Subtle gradient effect with background
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: COLORS.shadow,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 16,
        }
      : {
          elevation: 8,
        }),
  },

  appName: {
    ...TYPOGRAPHY.appName,
    color: COLORS.textDark,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },

  tagline: {
    ...TYPOGRAPHY.tagline,
    color: COLORS.textMedium,
    textAlign: 'center',
  },

  // =============================================
  // BOTTOM SECTION
  // =============================================

  bottomSection: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: Platform.OS === 'ios' ? SPACING['3xl'] : SPACING['2xl'],
  },

  loadingContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  loadingIndicator: {
    marginBottom: SPACING.md,
  },

  loadingText: {
    ...TYPOGRAPHY.loadingText,
    color: COLORS.textMedium,
    textAlign: 'center',
  },

  versionText: {
    ...TYPOGRAPHY.version,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
});

// =============================================
// EXPORT
// =============================================

export default SplashScreen;