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
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import axios, { AxiosError } from 'axios';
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
  primaryGradientStart: '#6C63FF',
  primaryGradientEnd: '#8B83FF',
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

const API_BASE_URL = "http://localhost:5000";


// =============================================
// TYPES
// =============================================

interface RegisterFormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface RegisterResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
}

// =============================================
// PLATFORM-AWARE WRAPPER
// =============================================
// On web, TouchableWithoutFeedback steals focus from TextInputs.
// So we only use it on native (iOS/Android).

const isWeb = Platform.OS === 'web';

const DismissWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  if (isWeb) {
    // On web, do NOT wrap with TouchableWithoutFeedback
    return <>{children}</>;
  }
  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      {children}
    </TouchableWithoutFeedback>
  );
};

// =============================================
// COMPONENT
// =============================================

const RegisterScreen: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);

  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  useEffect(() => {
    fadeAnim.value = withTiming(1, {
      duration: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    slideAnim.value = withTiming(0, {
      duration: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const updateField = useCallback(
    (field: keyof RegisterFormData, value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      setErrorMessage('');

      if (field === 'password') {
        calculatePasswordStrength(value);
      }
    },
    []
  );

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    setPasswordStrength(strength);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 2) return COLORS.error;
    if (passwordStrength <= 3) return COLORS.warning;
    if (passwordStrength <= 4) return COLORS.success;
    return COLORS.primary;
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 2) return 'Weak';
    if (passwordStrength <= 3) return 'Fair';
    if (passwordStrength <= 4) return 'Good';
    return 'Strong';
  };

  // =============================================
  // API CALLING FUNCTION
  // =============================================

  const registerUser = useCallback(
    async (userData: RegisterRequest): Promise<RegisterResponse> => {
      try {
        console.log('📤 Sending registration request:', {
          url: `${API_BASE_URL}/user/register`,
          data: userData,
        });

        const response = await axios.post<RegisterResponse>(
          `${API_BASE_URL}/user/register`,
          userData,
          {
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            timeout: 30000,
          }
        );

        console.log('📥 Registration response:', response.data);

        if (response.data && response.data.success === false) {
          throw new Error(response.data.message || 'Registration failed');
        }

        return response.data;
      } catch (error) {
        console.error('❌ Registration API error:', error);

        if (axios.isAxiosError(error)) {
          const axiosError = error as AxiosError<RegisterResponse>;

          if (!axiosError.response) {
            throw new Error(
              'Network error. Please check your internet connection.'
            );
          }

          const status = axiosError.response.status;
          const data = axiosError.response.data;

          console.log(`📊 Server responded with status ${status}:`, data);

          switch (status) {
            case 400:
              throw new Error(
                data?.message ||
                  'Invalid registration data. Please check your inputs.'
              );
            case 409:
              throw new Error(
                data?.message ||
                  'User already exists. Please login or use different email.'
              );
            case 422:
              throw new Error(
                data?.message ||
                  'Validation failed. Please check your inputs.'
              );
            case 500:
              throw new Error('Server error. Please try again later.');
            default:
              throw new Error(
                data?.message || `Registration failed (Status: ${status})`
              );
          }
        }

        throw new Error(
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred. Please try again.'
        );
      }
    },
    []
  );

  // =============================================
  // MAIN HANDLER
  // =============================================

  const handleRegister = useCallback(async () => {
    if (!isWeb) Keyboard.dismiss();
    setErrorMessage('');

    if (formData.fullName.trim().length < 2) {
      setErrorMessage('Full name must be at least 2 characters long');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      return;
    }

    const phoneRegex =
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      setErrorMessage('Please enter a valid phone number');
      return;
    }

    if (formData.password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    if (!termsAccepted) {
      setErrorMessage('Please accept the Terms of Service and Privacy Policy');
      return;
    }

    setIsLoading(true);

    try {
      const requestData: RegisterRequest = {
        name: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        password: formData.password,
      };

      const response = await registerUser(requestData);

      console.log('✅ Registration successful:', response);

      if (response.token) {
        await AsyncStorage.setItem('token', response.token);
        console.log('🔑 Token stored successfully');
      }

      if (response.user) {
        await AsyncStorage.setItem(
          'userData',
          JSON.stringify(response.user)
        );
        console.log('👤 User data stored successfully');
      }

      Alert.alert(
        'Registration Successful! 🎉',
        response.message ||
          'Your account has been created successfully. Welcome aboard!',
        [
          {
            text: 'Continue',
            onPress: () => {
              router.replace('/user');
            },
          },
        ]
      );
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : 'Registration failed. Please try again.';
      setErrorMessage(errorMsg);

      Alert.alert('Registration Failed', errorMsg, [
        { text: 'OK', style: 'default' },
      ]);

      console.error('❌ Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [formData, termsAccepted, registerUser]);

  // =============================================
  // SOCIAL LOGIN HANDLERS
  // =============================================

  const handleSocialLogin = useCallback(async (provider: string) => {
    setIsLoading(true);
    try {
      console.log(`🌐 Attempting ${provider} login`);
      await new Promise(resolve => setTimeout(resolve, 1500));
      Alert.alert(
        'Social Login',
        `${provider} authentication coming soon!`,
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      Alert.alert('Error', `Failed to login with ${provider}`);
      console.error('Social login error:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleTermsPress = useCallback(() => {
    setTermsAccepted(prev => !prev);
    setErrorMessage('');
  }, []);

  const isFormValid = useCallback(() => {
    return (
      formData.fullName.trim().length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(
        formData.phone.replace(/\s/g, '')
      ) &&
      formData.password.length >= 8 &&
      formData.password === formData.confirmPassword &&
      termsAccepted
    );
  }, [formData, termsAccepted]);

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <DismissWrapper>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Animated.View style={[styles.headerContainer, animatedStyle]}>
              <View style={styles.iconContainer}>
                <View style={styles.iconWrapper}>
                  <Ionicons
                    name="hotel-outline"
                    size={40}
                    color={COLORS.white}
                  />
                </View>
              </View>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>
                Join us and start your journey to amazing stays
              </Text>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(100).duration(500)}
              style={styles.formContainer}
            >
              {errorMessage ? (
                <View style={styles.errorContainer}>
                  <Ionicons
                    name="alert-circle"
                    size={20}
                    color={COLORS.error}
                  />
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}

              {/* Full Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="John Doe"
                    placeholderTextColor={COLORS.placeholder}
                    value={formData.fullName}
                    onChangeText={text => updateField('fullName', text)}
                    returnKeyType="next"
                    onSubmitEditing={() => emailRef.current?.focus()}
                    blurOnSubmit={false}
                  />
                </View>
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="mail-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    ref={emailRef}
                    style={styles.input}
                    placeholder="you@example.com"
                    placeholderTextColor={COLORS.placeholder}
                    value={formData.email}
                    onChangeText={text => updateField('email', text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="next"
                    onSubmitEditing={() => phoneRef.current?.focus()}
                    blurOnSubmit={false}
                  />
                </View>
              </View>

              {/* Phone */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="call-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <View style={styles.phoneWrapper}>
                    <View style={styles.countryCode}>
                      <Text style={styles.countryCodeText}>+1</Text>
                      <Ionicons
                        name="chevron-down"
                        size={16}
                        color={COLORS.textLight}
                      />
                    </View>
                    <TextInput
                      ref={phoneRef}
                      style={styles.phoneInput}
                      placeholder="(555) 000-0000"
                      placeholderTextColor={COLORS.placeholder}
                      value={formData.phone}
                      onChangeText={text => updateField('phone', text)}
                      keyboardType="phone-pad"
                      returnKeyType="next"
                      onSubmitEditing={() => passwordRef.current?.focus()}
                      blurOnSubmit={false}
                    />
                  </View>
                </View>
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    ref={passwordRef}
                    style={styles.input}
                    placeholder="Create a strong password"
                    placeholderTextColor={COLORS.placeholder}
                    value={formData.password}
                    onChangeText={text => updateField('password', text)}
                    secureTextEntry={!showPassword}
                    returnKeyType="next"
                    onSubmitEditing={() =>
                      confirmPasswordRef.current?.focus()
                    }
                    blurOnSubmit={false}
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

                {formData.password.length > 0 ? (
                  <View style={styles.strengthContainer}>
                    <View style={styles.strengthBar}>
                      {[1, 2, 3, 4, 5].map(index => (
                        <View
                          key={index}
                          style={[
                            styles.strengthSegment,
                            {
                              backgroundColor:
                                index <= passwordStrength
                                  ? getPasswordStrengthColor()
                                  : COLORS.border,
                            },
                          ]}
                        />
                      ))}
                    </View>
                    <Text
                      style={[
                        styles.strengthText,
                        { color: getPasswordStrengthColor() },
                      ]}
                    >
                      {getPasswordStrengthText()} Password
                    </Text>
                  </View>
                ) : null}
              </View>

              {/* Confirm Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm Password</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    formData.confirmPassword &&
                    formData.password !== formData.confirmPassword
                      ? styles.inputWrapperError
                      : null,
                  ]}
                >
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={COLORS.textLight}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    ref={confirmPasswordRef}
                    style={styles.input}
                    placeholder="Confirm your password"
                    placeholderTextColor={COLORS.placeholder}
                    value={formData.confirmPassword}
                    onChangeText={text => updateField('confirmPassword', text)}
                    secureTextEntry={!showConfirmPassword}
                    returnKeyType="done"
                    onSubmitEditing={handleRegister}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    <Ionicons
                      name={
                        showConfirmPassword ? 'eye-outline' : 'eye-off-outline'
                      }
                      size={20}
                      color={COLORS.textLight}
                    />
                  </TouchableOpacity>
                </View>
                {formData.confirmPassword &&
                formData.password !== formData.confirmPassword ? (
                  <Text style={styles.fieldErrorText}>
                    Passwords do not match
                  </Text>
                ) : null}
              </View>

              {/* Terms */}
              <TouchableOpacity
                style={styles.termsContainer}
                onPress={handleTermsPress}
                activeOpacity={0.7}
              >
                <View style={styles.checkbox}>
                  {termsAccepted ? (
                    <View style={styles.checkboxChecked}>
                      <Ionicons
                        name="checkmark"
                        size={16}
                        color={COLORS.white}
                      />
                    </View>
                  ) : (
                    <View style={styles.checkboxUnchecked} />
                  )}
                </View>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text style={styles.termsLink}>Terms of Service</Text>
                  {' and '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>

              {/* Register Button */}
              <TouchableOpacity
                style={[
                  styles.registerButton,
                  !isFormValid() ? styles.registerButtonDisabled : null,
                ]}
                onPress={handleRegister}
                disabled={!isFormValid() || isLoading}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.registerButtonContent,
                    isFormValid() ? styles.registerButtonActive : null,
                  ]}
                >
                  {isLoading ? (
                    <ActivityIndicator color={COLORS.white} size="small" />
                  ) : (
                    <Text style={styles.registerButtonText}>
                      Create Account
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            </Animated.View>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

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

            <TouchableOpacity
              onPress={() => router.push('./LoginScreen')}
              style={styles.footer}
            >
              <Text style={styles.footerText}>
                Already have an account?{' '}
                <Text style={styles.loginLink}>Sign In</Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.bottomSpacing} />
          </ScrollView>
        </DismissWrapper>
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

  phoneWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: SPACING.md,
    borderRightWidth: 1.5,
    borderRightColor: COLORS.border,
    marginRight: SPACING.md,
  },

  countryCodeText: {
    ...TYPOGRAPHY.input,
    color: COLORS.textPrimary,
    marginRight: SPACING.xs,
  },

  phoneInput: {
    flex: 1,
    ...TYPOGRAPHY.input,
    color: COLORS.textPrimary,
    paddingVertical: Platform.OS === 'ios' ? SPACING.md : SPACING.sm,
  },

  eyeButton: {
    padding: SPACING.xs,
  },

  strengthContainer: {
    marginTop: SPACING.sm,
  },

  strengthBar: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },

  strengthSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
  },

  strengthText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textLight,
  },

  fieldErrorText: {
    ...TYPOGRAPHY.small,
    color: COLORS.error,
    marginTop: SPACING.xs,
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
    gap: SPACING.sm,
  },

  errorText: {
    ...TYPOGRAPHY.small,
    color: COLORS.error,
    flex: 1,
  },

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING['2xl'],
    marginTop: SPACING.sm,
  },

  checkbox: {
    marginRight: SPACING.md,
    marginTop: 2,
  },

  checkboxChecked: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxUnchecked: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },

  termsText: {
    ...TYPOGRAPHY.link,
    color: COLORS.textSecondary,
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },

  termsLink: {
    color: COLORS.primary,
  },

  registerButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },

  registerButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },

  registerButtonContent: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    backgroundColor: '#D1D5DB',
  },

  registerButtonActive: {
    backgroundColor: COLORS.primary,
  },

  registerButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
  },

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

  footer: {
    alignItems: 'center',
  },

  footerText: {
    ...TYPOGRAPHY.link,
    color: COLORS.textSecondary,
    fontSize: 15,
  },

  loginLink: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  bottomSpacing: {
    height: Platform.OS === 'ios' ? SPACING.md : SPACING.xl,
  },
});

export default RegisterScreen;