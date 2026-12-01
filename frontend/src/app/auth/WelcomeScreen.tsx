import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router'

import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

// =============================================
// CONSTANTS
// =============================================

const COLORS = {
  primary: '#6C63FF',
  primaryLight: '#8B83FF',
  primaryDark: '#5A52D5',
  secondary: '#2D2B4E',
  accent: '#FF6584',
  background: '#FFFFFF',
  card: '#FFFFFF',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#A0A3BD',
  white: '#FFFFFF',
  shadow: 'rgba(108, 99, 255, 0.15)',
  gradientStart: '#6C63FF',
  gradientEnd: '#8B83FF',
};

const TYPOGRAPHY = {
  title: {
    fontSize: 36,
    fontWeight: '800' as const,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  button: {
    fontSize: 16,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
  small: {
    fontSize: 13,
    fontWeight: '500' as const,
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

// =============================================
// COMPONENT
// =============================================

interface WelcomeScreenProps {
  onLoginPress?: () => void;
  onRegisterPress?: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onLoginPress,
  onRegisterPress,
}) => {
  // =============================================
  // ANIMATIONS
  // =============================================

  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(40);
  const titleOpacity = useSharedValue(0);
  const subtitleTranslateY = useSharedValue(30);
  const subtitleOpacity = useSharedValue(0);
  const buttonsTranslateY = useSharedValue(50);
  const buttonsOpacity = useSharedValue(0);
  const decorativeScale = useSharedValue(0);

  useEffect(() => {
    // Logo animation
    logoScale.value = withSequence(
      withTiming(1.1, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) }),
      withTiming(1, { duration: 400, easing: Easing.bezier(0.25, 0.1, 0.25, 1) })
    );
    logoOpacity.value = withTiming(1, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });

    // Title animation (staggered)
    setTimeout(() => {
      titleTranslateY.value = withTiming(0, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      titleOpacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }, 300);

    // Subtitle animation (staggered)
    setTimeout(() => {
      subtitleTranslateY.value = withTiming(0, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      subtitleOpacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }, 500);

    // Buttons animation (staggered)
    setTimeout(() => {
      buttonsTranslateY.value = withTiming(0, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      buttonsOpacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }, 700);

    // Decorative background animation
    decorativeScale.value = withTiming(1, {
      duration: 800,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, []);

  // =============================================
  // ANIMATED STYLES
  // =============================================

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: titleTranslateY.value }],
    opacity: titleOpacity.value,
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: subtitleTranslateY.value }],
    opacity: subtitleOpacity.value,
  }));

  const buttonsAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: buttonsTranslateY.value }],
    opacity: buttonsOpacity.value,
  }));

  const decorativeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: decorativeScale.value }],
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
            DECORATIVE BACKGROUND
            ============================================= */}
        <Animated.View style={[styles.decorativeCircle1, decorativeAnimatedStyle]} />
        <Animated.View style={[styles.decorativeCircle2, decorativeAnimatedStyle]} />
        <Animated.View style={[styles.decorativeCircle3, decorativeAnimatedStyle]} />

        {/* =============================================
            TOP SECTION
            ============================================= */}
        <View style={styles.topSection}>
          {/* Hero Image Area */}
          <Animated.View style={[styles.heroContainer, logoAnimatedStyle]}>
            <View style={styles.heroImageWrapper}>
              <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                style={styles.heroGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.heroIconContainer}>
                  <Ionicons name="bed-outline" size={56} color={COLORS.white} />
                  <View style={styles.heroBadge}>
                    <Ionicons name="star" size={14} color={COLORS.white} />
                  </View>
                </View>
              </LinearGradient>
            </View>
          </Animated.View>
        </View>

        {/* =============================================
            CENTER SECTION - Content
            ============================================= */}
        <View style={styles.centerSection}>
          <Animated.Text style={[styles.title, titleAnimatedStyle]}>
            Find Your Perfect Stay
          </Animated.Text>

          <Animated.Text style={[styles.subtitle, subtitleAnimatedStyle]}>
            Discover amazing hotels, book effortlessly, and enjoy unforgettable experiences around the world.
          </Animated.Text>
        </View>

        {/* =============================================
            BOTTOM SECTION - Buttons
            ============================================= */}
        <Animated.View style={[styles.bottomSection, buttonsAnimatedStyle]}>
          {/* Sign Up Button (Primary) */}
          <TouchableOpacity
            style={styles.registerButton}
            onPress={()=>router.replace("./RegisterScreen")}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.gradientStart, COLORS.gradientEnd]}
              style={styles.registerGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.registerButtonText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>

          {/* Sign In Button (Secondary) */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={()=>router.replace("./LoginScreen")}
            activeOpacity={0.7}
          >
            <Text style={styles.loginButtonText}>I Already Have an Account</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.primary} />
          </TouchableOpacity>

          {/* Footer Text */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              By continuing, you agree to our{' '}
              <Text style={styles.footerLink}>Terms of Service</Text>
              {' and '}
              <Text style={styles.footerLink}>Privacy Policy</Text>
            </Text>
          </View>
        </Animated.View>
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
  // DECORATIVE BACKGROUND
  // =============================================

  decorativeCircle1: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(108, 99, 255, 0.05)',
  },

  decorativeCircle2: {
    position: 'absolute',
    top: 120,
    left: -60,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(108, 99, 255, 0.04)',
  },

  decorativeCircle3: {
    position: 'absolute',
    bottom: 200,
    right: -40,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(108, 99, 255, 0.03)',
  },

  // =============================================
  // TOP SECTION
  // =============================================

  topSection: {
    flex: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroImageWrapper: {
    width: 160,
    height: 160,
    borderRadius: 40,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 32,
    elevation: 16,
  },

  heroGradient: {
    width: 160,
    height: 160,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroIconContainer: {
    position: 'relative',
  },

  heroBadge: {
    position: 'absolute',
    top: -8,
    right: -28,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  // =============================================
  // CENTER SECTION
  // =============================================

  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
  },

  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },

  subtitle: {
    ...TYPOGRAPHY.subtitle,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: width * 0.85,
    lineHeight: 26,
  },

  // =============================================
  // BOTTOM SECTION
  // =============================================

  bottomSection: {
    flex: 0.8,
    justifyContent: 'flex-end',
    paddingBottom: Platform.OS === 'ios' ? SPACING['3xl'] : SPACING['2xl'],
  },

  registerButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 10,
  },

  registerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    minHeight: 56,
    gap: SPACING.sm,
  },

  registerButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
  },

  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    borderRadius: 16,
    backgroundColor: 'transparent',
    gap: SPACING.xs,
  },

  loginButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.primary,
    fontSize: 15,
  },

  footerContainer: {
    marginTop: SPACING['2xl'],
    alignItems: 'center',
  },

  footerText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 18,
  },

  footerLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

// =============================================
// EXPORT
// =============================================

export default WelcomeScreen;