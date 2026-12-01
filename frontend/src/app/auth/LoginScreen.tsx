import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  FadeInDown,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

// =============================================
// CONSTANTS
// =============================================

const COLORS = {
  primary: '#6C63FF',
  primaryLight: '#8B83FF',
  primaryDark: '#5A52D5',
  secondary: '#2D2B4E',
  accent: '#FF6584',
  success: '#2ECC71',
  error: '#E74C3C',
  warning: '#F39C12',
  background: '#F8F9FE',
  card: '#FFFFFF',
  cardShadow: 'rgba(108, 99, 255, 0.08)',
  border: '#E8EAF6',
  borderFocused: '#6C63FF',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#A0A3BD',
  placeholder: '#C5C7D6',
  white: '#FFFFFF',
  inputBg: '#F5F6FA',
  socialBg: '#F5F6FA',
};

const TYPOGRAPHY = {
  heading: {
    fontSize: 32,
    fontWeight: '800' as const,
    letterSpacing: -0.5,
  },
  subheading: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600' as const,
    letterSpacing: 0.3,
  },
  input: {
    fontSize: 16,
    fontWeight: '400' as const,
  },
  button: {
    fontSize: 16,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
  small: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
  link: {
    fontSize: 14,
    fontWeight: '600' as const,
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
};

// =============================================
// API CONFIGURATION
// =============================================

const API_BASE_URL = 'http://10.24.78.27:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// =============================================
// COMPONENT
// =============================================

const LoginScreen: React.FC = () => {
  // =============================================
  // STATE
  // =============================================

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Refs
  const passwordRef = useRef<TextInput>(null);

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  useEffect(() => {
    // Check if user was previously logged in
    checkRememberMe();
  }, []);

  useEffect(() => {
    fadeAnim.value = withTiming(1, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    slideAnim.value = withTiming(0, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const checkRememberMe = useCallback(async () => {
    try {
      const savedEmail = await AsyncStorage.getItem('rememberedEmail');
      if (savedEmail) {
        setFormData(prev => ({ ...prev, email: savedEmail }));
        setRememberMe(true);
      }
    } catch (error) {
      console.error('Error loading remembered email:', error);
    }
  }, []);

  const updateField = useCallback((field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setLoginError(null);
  }, []);

  // =============================================
  // API CALLING FUNCTIONS
  // =============================================

  const loginUser = useCallback(async () => {
    try {
      const requestData = {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      console.log('Sending login request:', { email: requestData.email });

      const response = await apiClient.post('/users/login', requestData);

      console.log('Login response:', response.data);

      return response.data;
    } catch (error) {
      console.error('Login API error:', error);

      if (axios.isAxiosError(error)) {
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          if (status === 400) {
            throw new Error(data.message || 'Invalid login credentials. Please check your inputs.');
          } else if (status === 401) {
            throw new Error(data.message || 'Invalid email or password. Please try again.');
          } else if (status === 404) {
            throw new Error(data.message || 'User not found. Please check your email or register.');
          } else if (status === 422) {
            throw new Error(data.message || 'Validation failed. Please check your inputs.');
          } else if (status === 500) {
            throw new Error('Server error. Please try again later.');
          } else {
            throw new Error(data.message || `Login failed (Status: ${status})`);
          }
        } else if (error.request) {
          throw new Error('Network error. Please check your internet connection.');
        } else {
          throw new Error(error.message || 'An error occurred during login.');
        }
      }

      throw new Error('An unexpected error occurred. Please try again.');
    }
  }, [formData]);

  const handleLogin = useCallback(async () => {
    Keyboard.dismiss();

    // Clear previous error
    setLoginError(null);

    // Validate email
    if (!formData.email.trim()) {
      setLoginError('Please enter your email address');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setLoginError('Please enter a valid email address');
      return;
    }

    // Validate password
    if (!formData.password) {
      setLoginError('Please enter your password');
      return;
    }

    if (formData.password.length < 8) {
      setLoginError('Password must be at least 8 characters long');
      return;
    }

    setIsLoading(true);

    try {
      const response = await loginUser();

      // Store token if provided
      if (response.token) {
        await AsyncStorage.setItem('token', response.token);
        
        if (response.user.role === "ADMIN") {
					router.replace("/(admin)");
					return
				}
				if (response.user.role === "SUPER_ADMIN") {
					router.replace("/(superadmin)");
					return
				}
				if (response.user.role === "USER") {
					router.replace("/(user)");
					return
				}
      }

      Alert.alert(
        'Welcome Back! 🎉',
        'You have successfully logged in.',
      );

    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Login failed. Please try again.';
      setLoginError(errorMsg);
      Alert.alert('Login Failed', errorMsg);
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [formData, rememberMe, loginUser]);

  const handleSocialLogin = useCallback(async (provider: string) => {
    setIsLoading(true);
    try {
      // Implement your social login API call here
      // const response = await apiClient.post('/api/auth/social-login', { provider });

      console.log(`Continue with ${provider}`);

      Alert.alert(
        'Social Login',
        `${provider} authentication coming soon!`
      );
    } catch (error) {
      Alert.alert('Error', `Failed to login with ${provider}`);
      console.error('Social login error:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleForgotPassword = useCallback(() => {
    console.log('Navigate to forgot password');
    // Navigate to forgot password screen
    // router.push('./ForgotPasswordScreen');
  }, []);

  const handleRememberMe = useCallback(() => {
    setRememberMe(prev => !prev);
    setLoginError(null);
  }, []);

  const dismissKeyboard = useCallback(() => {
    Keyboard.dismiss();
  }, []);

  const isFormValid = () => {
    return (
      formData.email.trim().length > 0 &&
      formData.password.trim().length >= 8
    );
  };

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <Animated.View style={[styles.headerContainer, animatedStyle]}>
              <View style={styles.iconContainer}>
                <View style={styles.iconWrapper}>
                  <Ionicons name="hotel-outline" size={40} color={COLORS.white} />
                </View>
              </View>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>
                Sign in to continue your journey
              </Text>
            </Animated.View>

            {/* Form */}
            <Animated.View
              entering={FadeInDown.delay(100).duration(500)}
              style={styles.formContainer}
            >
              {/* Error Message */}
              {loginError && (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={20} color={COLORS.error} />
                  <Text style={styles.errorText}>{loginError}</Text>
                </View>
              )}

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <View style={[
                  styles.inputWrapper,
                  loginError && styles.inputWrapperError,
                ]}>
                  <Ionicons
                    name="mail-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="you@example.com"
                    placeholderTextColor={COLORS.placeholder}
                    value={formData.email}
                    onChangeText={(text) => updateField('email', text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="next"
                    onSubmitEditing={() => passwordRef.current?.focus()}
                    blurOnSubmit={false}
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View style={[
                  styles.inputWrapper,
                  loginError && styles.inputWrapperError,
                ]}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    ref={passwordRef}
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor={COLORS.placeholder}
                    value={formData.password}
                    onChangeText={(text) => updateField('password', text)}
                    secureTextEntry={!showPassword}
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color={COLORS.textLight}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Options Row */}
              <View style={styles.optionsContainer}>
                <TouchableOpacity
                  style={styles.rememberMeContainer}
                  onPress={handleRememberMe}
                  activeOpacity={0.7}
                >
                  <View style={styles.checkbox}>
                    {rememberMe ? (
                      <View style={styles.checkboxChecked}>
                        <Ionicons name="checkmark" size={14} color={COLORS.white} />
                      </View>
                    ) : (
                      <View style={styles.checkboxUnchecked} />
                    )}
                  </View>
                  <Text style={styles.rememberMeText}>Remember Me</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleForgotPassword}>
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                style={[
                  styles.loginButton,
                  !isFormValid() && styles.loginButtonDisabled,
                ]}
                onPress={handleLogin}
                disabled={!isFormValid() || isLoading}
                activeOpacity={0.8}
              >
                <View style={[
                  styles.loginButtonContent,
                  isFormValid() && styles.loginButtonActive,
                ]}>
                  {isLoading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <Text style={styles.loginButtonText}>Sign In</Text>
                  )}
                </View>
              </TouchableOpacity>
            </Animated.View>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Buttons */}
            <View style={styles.socialContainer}>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialLogin('Google')}
              >
                <View style={styles.socialIconContainer}>
                  <Ionicons name="logo-google" size={24} color="#DB4437" />
                </View>
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialLogin('Apple')}
              >
                <View style={styles.socialIconContainer}>
                  <Ionicons name="logo-apple" size={24} color="#000000" />
                </View>
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialLogin('Facebook')}
              >
                <View style={styles.socialIconContainer}>
                  <Ionicons name="logo-facebook" size={24} color="#1877F2" />
                </View>
                <Text style={styles.socialButtonText}>Facebook</Text>
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <TouchableOpacity onPress={() => router.push("./RegisterScreen")} style={styles.footer}>
              <Text style={styles.footerText}>
                Don't have an account?{' '}
                <Text style={styles.registerLink}>Sign Up</Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.bottomSpacing} />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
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

  keyboardAvoidingView: {
    flex: 1,
  },

  scrollView: {
    flex: 1,
  },

  scrollViewContent: {
    paddingHorizontal: SPACING['2xl'],
    paddingTop: Platform.OS === 'ios' ? SPACING.md : SPACING['3xl'],
    paddingBottom: SPACING['3xl'],
  },

  // Header
  headerContainer: {
    alignItems: 'center',
    marginBottom: SPACING['4xl'],
  },

  iconContainer: {
    marginBottom: SPACING.lg,
  },

  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },

  title: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  subtitle: {
    ...TYPOGRAPHY.subheading,
    color: COLORS.textSecondary,
    textAlign: 'center',
    maxWidth: width * 0.75,
  },

  // Form
  formContainer: {
    marginBottom: SPACING['2xl'],
  },

  inputGroup: {
    marginBottom: SPACING.lg,
  },

  label: {
    ...TYPOGRAPHY.label,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingHorizontal: SPACING.lg,
    minHeight: 54,
  },

  inputWrapperError: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.white,
  },

  inputIcon: {
    marginRight: SPACING.md,
  },

  input: {
    flex: 1,
    ...TYPOGRAPHY.input,
    color: COLORS.textPrimary,
    paddingVertical: Platform.OS === 'ios' ? SPACING.md : SPACING.sm,
  },

  eyeButton: {
    padding: SPACING.xs,
  },

  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  errorText: {
    ...TYPOGRAPHY.small,
    color: COLORS.error,
    marginLeft: SPACING.sm,
    flex: 1,
  },

  // Options
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING['2xl'],
  },

  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    marginRight: SPACING.sm,
  },

  checkboxChecked: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxUnchecked: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },

  rememberMeText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
  },

  forgotPasswordText: {
    ...TYPOGRAPHY.small,
    color: COLORS.primary,
    fontWeight: '600',
  },

  // Login Button
  loginButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },

  loginButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },

  loginButtonContent: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    backgroundColor: '#D1D5DB',
  },

  loginButtonActive: {
    backgroundColor: COLORS.primary,
  },

  loginButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
  },

  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING['2xl'],
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },

  dividerText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textLight,
    marginHorizontal: SPACING.lg,
  },

  // Social
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.md,
    marginBottom: SPACING['3xl'],
  },

  socialButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.socialBg,
    borderRadius: 14,
    paddingVertical: SPACING.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  socialIconContainer: {
    marginBottom: SPACING.xs,
  },

  socialButtonText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },

  // Footer
  footer: {
    alignItems: 'center',
  },

  footerText: {
    ...TYPOGRAPHY.link,
    color: COLORS.textSecondary,
    fontSize: 15,
  },

  registerLink: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  bottomSpacing: {
    height: Platform.OS === 'ios' ? SPACING.md : SPACING.xl,
  },
});

export default LoginScreen;