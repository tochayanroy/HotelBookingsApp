import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  Platform,
  Dimensions,
  TextInput,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

// =============================================
// CONSTANTS
// =============================================

const COLORS = {
  primary: '#6C63FF',
  primaryLight: '#8B83FF',
  primaryDark: '#5A52D5',
  primaryGradient: ['#6C63FF', '#8B83FF'],
  secondary: '#2D2B4E',
  accent: '#FF6584',
  accentLight: '#FF8FA3',
  success: '#2ECC71',
  successLight: '#55EFC4',
  warning: '#F39C12',
  warningLight: '#FDCB6E',
  info: '#3498DB',
  infoLight: '#74B9FF',
  background: '#F8F9FE',
  backgroundDark: '#EDEFF7',
  card: '#FFFFFF',
  cardShadow: 'rgba(108, 99, 255, 0.08)',
  border: '#E8EAF6',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#A0A3BD',
  placeholder: '#C5C7D6',
  white: '#FFFFFF',
  black: '#000000',
  gradientStart: '#6C63FF',
  gradientEnd: '#8B83FF',
  glassBackground: 'rgba(255,255,255,0.85)',
  error: '#FF3B30',
  errorLight: '#FFE5E5',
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
// MOCK DATA
// =============================================

const PAYMENT_DATA = {
  bookingId: 'BK-2024-001234',
  hotelName: 'Grand Plaza Hotel',
  roomName: 'Deluxe King Room',
  checkIn: '2024-12-20',
  checkOut: '2024-12-25',
  nights: 5,
  guests: 2,
  rooms: 1,
  roomPrice: 299,
  subtotal: 1495, // 299 * 5 nights
  tax: 179.40, // 12% tax
  serviceFee: 75,
  total: 1749.40,
  currency: 'USD',
};

// =============================================
// PAYMENT SCREEN COMPONENT
// =============================================

interface PaymentScreenProps {
  bookingData?: any;
  onBackPress?: () => void;
  onPaymentSuccess?: (transactionId: string) => void;
  onPaymentFailure?: (error: string) => void;
}

const PaymentScreen: React.FC<PaymentScreenProps> = ({
  bookingData = PAYMENT_DATA,
  onBackPress,
  onPaymentSuccess,
  onPaymentFailure,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'applepay' | 'googlepay'>('card');
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  
  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  // =============================================
  // SAVED CARDS (MOCK)
  // =============================================

  const savedCards = [
    {
      id: 'card1',
      last4: '4242',
      type: 'Visa',
      expiry: '12/25',
      name: 'John Doe',
      isDefault: true,
    },
    {
      id: 'card2',
      last4: '8888',
      type: 'Mastercard',
      expiry: '08/26',
      name: 'John Doe',
      isDefault: false,
    },
  ];

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    fadeAnim.value = withTiming(1, {
      duration: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    slideAnim.value = withTiming(0, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, []);

  const fadeAnimatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const handlePaymentMethodSelect = useCallback((method: 'card' | 'paypal' | 'applepay' | 'googlepay') => {
    setPaymentMethod(method);
  }, []);

  const handleSelectCard = useCallback((cardId: string) => {
    setSelectedCard(cardId);
  }, []);

  const handleAddCard = useCallback(() => {
    // Validate card
    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (cleanCardNumber.length < 16) {
      Alert.alert('Error', 'Please enter a valid card number');
      return;
    }
    if (cardExpiry.length < 5) {
      Alert.alert('Error', 'Please enter a valid expiry date (MM/YY)');
      return;
    }
    if (cardCvv.length < 3) {
      Alert.alert('Error', 'Please enter a valid CVV');
      return;
    }
    if (!cardName.trim()) {
      Alert.alert('Error', 'Please enter the cardholder name');
      return;
    }

    // Add card logic here
    Alert.alert('Success', 'Card added successfully!');
    setShowAddCardModal(false);
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setCardName('');
  }, [cardNumber, cardExpiry, cardCvv, cardName]);

  const handleProcessPayment = useCallback(async () => {
    setIsProcessing(true);

    // Simulate payment processing
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Random success/failure for demo
      const isSuccess = Math.random() > 0.1;
      
      if (isSuccess) {
        const transactionId = 'TXN-' + Date.now().toString().slice(-8);
        setShowSuccessModal(true);
        setTimeout(() => {
          setShowSuccessModal(false);
          onPaymentSuccess?.(transactionId);
        }, 2500);
      } else {
        throw new Error('Payment failed. Please try again.');
      }
    } catch (error) {
      onPaymentFailure?.(error instanceof Error ? error.message : 'Payment failed');
      Alert.alert('Payment Failed', 'There was an issue processing your payment. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [onPaymentSuccess, onPaymentFailure]);

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : cleaned;
  };

  const formatExpiry = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (text: string) => {
    const formatted = formatCardNumber(text);
    if (formatted.length <= 19) {
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (text: string) => {
    const formatted = formatExpiry(text);
    if (formatted.length <= 5) {
      setCardExpiry(formatted);
    }
  };

  const handleCvvChange = (text: string) => {
    if (text.length <= 4) {
      setCardCvv(text);
    }
  };

  const getCardIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return 'cc-visa';
      case 'mastercard':
        return 'cc-mastercard';
      case 'amex':
        return 'cc-amex';
      case 'discover':
        return 'cc-discover';
      default:
        return 'credit-card';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card':
        return 'credit-card';
      case 'paypal':
        return 'paypal';
      case 'applepay':
        return 'apple';
      case 'googlepay':
        return 'google';
      default:
        return 'credit-card';
    }
  };

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBackPress}
        activeOpacity={0.7}
      >
        <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Payment</Text>
      <View style={styles.headerRight} />
    </View>
  );

  const renderBookingSummary = () => (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>Booking Summary</Text>
      
      <View style={styles.summaryRow}>
        <View style={styles.summaryHotelInfo}>
          <Text style={styles.summaryHotelName}>{bookingData.hotelName}</Text>
          <Text style={styles.summaryRoomName}>{bookingData.roomName}</Text>
        </View>
        <Text style={styles.summaryBookingId}>{bookingData.bookingId}</Text>
      </View>

      <View style={styles.summaryDivider} />

      <View style={styles.summaryDates}>
        <View style={styles.summaryDateItem}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.primary} />
          <View>
            <Text style={styles.summaryDateLabel}>Check-in</Text>
            <Text style={styles.summaryDateValue}>
              {new Date(bookingData.checkIn).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </Text>
          </View>
        </View>
        <View style={styles.summaryDateDivider} />
        <View style={styles.summaryDateItem}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.primary} />
          <View>
            <Text style={styles.summaryDateLabel}>Check-out</Text>
            <Text style={styles.summaryDateValue}>
              {new Date(bookingData.checkOut).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.summaryDetails}>
        <View style={styles.summaryDetail}>
          <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
          <Text style={styles.summaryDetailText}>{bookingData.nights} nights</Text>
        </View>
        <View style={styles.summaryDetail}>
          <Ionicons name="people-outline" size={14} color={COLORS.textLight} />
          <Text style={styles.summaryDetailText}>{bookingData.guests} guests</Text>
        </View>
        <View style={styles.summaryDetail}>
          <Ionicons name="bed-outline" size={14} color={COLORS.textLight} />
          <Text style={styles.summaryDetailText}>{bookingData.rooms} room</Text>
        </View>
      </View>
    </View>
  );

  const renderPaymentMethods = () => (
    <View style={styles.methodsContainer}>
      <Text style={styles.methodsTitle}>Payment Method</Text>
      
      <TouchableOpacity
        style={[
          styles.methodOption,
          paymentMethod === 'card' && styles.methodOptionActive,
        ]}
        onPress={() => handlePaymentMethodSelect('card')}
        activeOpacity={0.7}
      >
        <View style={styles.methodOptionLeft}>
          <View style={[
            styles.methodIconWrapper,
            paymentMethod === 'card' && styles.methodIconWrapperActive,
          ]}>
            <Ionicons name="card-outline" size={20} color={paymentMethod === 'card' ? COLORS.white : COLORS.primary} />
          </View>
          <Text style={styles.methodOptionText}>Credit / Debit Card</Text>
        </View>
        {paymentMethod === 'card' && (
          <Ionicons name="checkmark-circle" size={22} color={COLORS.primary} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.methodOption,
          paymentMethod === 'paypal' && styles.methodOptionActive,
        ]}
        onPress={() => handlePaymentMethodSelect('paypal')}
        activeOpacity={0.7}
      >
        <View style={styles.methodOptionLeft}>
          <View style={[
            styles.methodIconWrapper,
            paymentMethod === 'paypal' && styles.methodIconWrapperActive,
          ]}>
            <FontAwesome5 name="paypal" size={18} color={paymentMethod === 'paypal' ? COLORS.white : COLORS.primary} />
          </View>
          <Text style={styles.methodOptionText}>PayPal</Text>
        </View>
        {paymentMethod === 'paypal' && (
          <Ionicons name="checkmark-circle" size={22} color={COLORS.primary} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.methodOption,
          paymentMethod === 'applepay' && styles.methodOptionActive,
        ]}
        onPress={() => handlePaymentMethodSelect('applepay')}
        activeOpacity={0.7}
      >
        <View style={styles.methodOptionLeft}>
          <View style={[
            styles.methodIconWrapper,
            paymentMethod === 'applepay' && styles.methodIconWrapperActive,
          ]}>
            <Ionicons name="logo-apple" size={20} color={paymentMethod === 'applepay' ? COLORS.white : COLORS.primary} />
          </View>
          <Text style={styles.methodOptionText}>Apple Pay</Text>
        </View>
        {paymentMethod === 'applepay' && (
          <Ionicons name="checkmark-circle" size={22} color={COLORS.primary} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.methodOption,
          paymentMethod === 'googlepay' && styles.methodOptionActive,
        ]}
        onPress={() => handlePaymentMethodSelect('googlepay')}
        activeOpacity={0.7}
      >
        <View style={styles.methodOptionLeft}>
          <View style={[
            styles.methodIconWrapper,
            paymentMethod === 'googlepay' && styles.methodIconWrapperActive,
          ]}>
            <Ionicons name="logo-google" size={18} color={paymentMethod === 'googlepay' ? COLORS.white : COLORS.primary} />
          </View>
          <Text style={styles.methodOptionText}>Google Pay</Text>
        </View>
        {paymentMethod === 'googlepay' && (
          <Ionicons name="checkmark-circle" size={22} color={COLORS.primary} />
        )}
      </TouchableOpacity>
    </View>
  );

  const renderSavedCards = () => (
    <View style={styles.cardsContainer}>
      <View style={styles.cardsHeader}>
        <Text style={styles.cardsTitle}>Saved Cards</Text>
        <TouchableOpacity
          style={styles.addCardButton}
          onPress={() => setShowAddCardModal(true)}
          activeOpacity={0.7}
        >
          <Ionicons name="add-circle-outline" size={22} color={COLORS.primary} />
          <Text style={styles.addCardText}>Add New</Text>
        </TouchableOpacity>
      </View>

      {savedCards.map((card) => (
        <TouchableOpacity
          key={card.id}
          style={[
            styles.cardItem,
            selectedCard === card.id && styles.cardItemActive,
          ]}
          onPress={() => handleSelectCard(card.id)}
          activeOpacity={0.7}
        >
          <View style={styles.cardItemLeft}>
            <View style={styles.cardTypeIcon}>
              <FontAwesome5 name={getCardIcon(card.type)} size={24} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.cardType}>{card.type}</Text>
              <Text style={styles.cardNumber}>•••• {card.last4}</Text>
              <Text style={styles.cardExpiry}>Expires {card.expiry}</Text>
            </View>
          </View>
          <View style={styles.cardItemRight}>
            {card.isDefault && (
              <View style={styles.defaultBadge}>
                <Text style={styles.defaultBadgeText}>Default</Text>
              </View>
            )}
            {selectedCard === card.id && (
              <Ionicons name="checkmark-circle" size={22} color={COLORS.primary} />
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderPriceBreakdown = () => (
    <View style={styles.priceContainer}>
      <Text style={styles.priceTitle}>Price Breakdown</Text>
      
      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>
          {bookingData.roomPrice} x {bookingData.nights} nights
        </Text>
        <Text style={styles.priceValue}>${bookingData.subtotal}</Text>
      </View>
      
      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>Taxes (12%)</Text>
        <Text style={styles.priceValue}>${bookingData.tax}</Text>
      </View>
      
      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>Service Fee</Text>
        <Text style={styles.priceValue}>${bookingData.serviceFee}</Text>
      </View>
      
      <View style={styles.priceDivider} />
      
      <View style={styles.priceTotalRow}>
        <Text style={styles.priceTotalLabel}>Total</Text>
        <Text style={styles.priceTotalValue}>${bookingData.total}</Text>
      </View>
    </View>
  );

  const renderPaymentButton = () => (
    <TouchableOpacity
      style={[
        styles.paymentButton,
        isProcessing && styles.paymentButtonDisabled,
      ]}
      onPress={handleProcessPayment}
      disabled={isProcessing}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={isProcessing ? ['#D1D5DB', '#D1D5DB'] : COLORS.primaryGradient}
        style={styles.paymentButtonGradient}
      >
        {isProcessing ? (
          <View style={styles.paymentButtonLoading}>
            <ActivityIndicator color={COLORS.white} size="small" />
            <Text style={styles.paymentButtonText}>Processing...</Text>
          </View>
        ) : (
          <Text style={styles.paymentButtonText}>
            Pay ${bookingData.total}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <Animated.View style={[styles.container, fadeAnimatedStyle]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {renderHeader()}
          {renderBookingSummary()}
          {renderPaymentMethods()}
          {paymentMethod === 'card' && renderSavedCards()}
          {renderPriceBreakdown()}
          {renderPaymentButton()}
          
          <View style={styles.footerSpacing} />
        </ScrollView>

        {/* =============================================
            ADD CARD MODAL
            ============================================= */}
        <Modal
          visible={showAddCardModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowAddCardModal(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowAddCardModal(false)}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.addCardModal}>
                <View style={styles.addCardHeader}>
                  <Text style={styles.addCardTitle}>Add New Card</Text>
                  <TouchableOpacity
                    onPress={() => setShowAddCardModal(false)}
                    style={styles.addCardClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <View style={styles.addCardForm}>
                  {/* Card Preview */}
                  <View style={styles.cardPreview}>
                    <LinearGradient
                      colors={['#667eea', '#764ba2']}
                      style={styles.cardPreviewGradient}
                    >
                      <View style={styles.cardPreviewTop}>
                        <Text style={styles.cardPreviewType}>Visa</Text>
                        <Ionicons name="card-outline" size={24} color={COLORS.white} />
                      </View>
                      <Text style={styles.cardPreviewNumber}>
                        {cardNumber || '•••• •••• •••• ••••'}
                      </Text>
                      <View style={styles.cardPreviewBottom}>
                        <View>
                          <Text style={styles.cardPreviewLabel}>Cardholder</Text>
                          <Text style={styles.cardPreviewValue}>
                            {cardName || 'Full Name'}
                          </Text>
                        </View>
                        <View>
                          <Text style={styles.cardPreviewLabel}>Expires</Text>
                          <Text style={styles.cardPreviewValue}>
                            {cardExpiry || 'MM/YY'}
                          </Text>
                        </View>
                      </View>
                    </LinearGradient>
                  </View>

                  {/* Card Number */}
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Card Number</Text>
                    <View style={styles.formInputWrapper}>
                      <Ionicons name="card-outline" size={20} color={COLORS.textLight} style={styles.formIcon} />
                      <TextInput
                        style={styles.formInput}
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChangeText={handleCardNumberChange}
                        keyboardType="number-pad"
                        maxLength={19}
                        placeholderTextColor={COLORS.placeholder}
                      />
                    </View>
                  </View>

                  <View style={styles.formRow}>
                    {/* Expiry */}
                    <View style={[styles.formGroup, styles.formGroupHalf]}>
                      <Text style={styles.formLabel}>Expiry Date</Text>
                      <View style={styles.formInputWrapper}>
                        <Ionicons name="calendar-outline" size={20} color={COLORS.textLight} style={styles.formIcon} />
                        <TextInput
                          style={styles.formInput}
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChangeText={handleExpiryChange}
                          keyboardType="number-pad"
                          maxLength={5}
                          placeholderTextColor={COLORS.placeholder}
                        />
                      </View>
                    </View>

                    {/* CVV */}
                    <View style={[styles.formGroup, styles.formGroupHalf]}>
                      <Text style={styles.formLabel}>CVV</Text>
                      <View style={styles.formInputWrapper}>
                        <Ionicons name="lock-closed-outline" size={20} color={COLORS.textLight} style={styles.formIcon} />
                        <TextInput
                          style={styles.formInput}
                          placeholder="123"
                          value={cardCvv}
                          onChangeText={handleCvvChange}
                          keyboardType="number-pad"
                          maxLength={4}
                          secureTextEntry
                          placeholderTextColor={COLORS.placeholder}
                        />
                      </View>
                    </View>
                  </View>

                  {/* Cardholder Name */}
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Cardholder Name</Text>
                    <View style={styles.formInputWrapper}>
                      <Ionicons name="person-outline" size={20} color={COLORS.textLight} style={styles.formIcon} />
                      <TextInput
                        style={styles.formInput}
                        placeholder="John Doe"
                        value={cardName}
                        onChangeText={setCardName}
                        placeholderTextColor={COLORS.placeholder}
                      />
                    </View>
                  </View>

                  {/* Save Card */}
                  <TouchableOpacity
                    style={styles.saveCardToggle}
                    onPress={() => setSaveCard(!saveCard)}
                    activeOpacity={0.7}
                  >
                    <View style={[
                      styles.saveCardCheckbox,
                      saveCard && styles.saveCardCheckboxActive,
                    ]}>
                      {saveCard && (
                        <Ionicons name="checkmark" size={14} color={COLORS.white} />
                      )}
                    </View>
                    <Text style={styles.saveCardText}>Save card for future payments</Text>
                  </TouchableOpacity>

                  {/* Add Button */}
                  <TouchableOpacity
                    style={styles.addCardSubmit}
                    onPress={handleAddCard}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={COLORS.primaryGradient}
                      style={styles.addCardSubmitGradient}
                    >
                      <Text style={styles.addCardSubmitText}>Add Card</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>

        {/* =============================================
            SUCCESS MODAL
            ============================================= */}
        <Modal
          visible={showSuccessModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowSuccessModal(false)}
        >
          <View style={styles.successModalOverlay}>
            <BlurView intensity={50} style={styles.successModalBlur}>
              <View style={styles.successModal}>
                <View style={styles.successIconWrapper}>
                  <LinearGradient
                    colors={['#2ECC71', '#27AE60']}
                    style={styles.successIconGradient}
                  >
                    <Ionicons name="checkmark" size={48} color={COLORS.white} />
                  </LinearGradient>
                </View>
                <Text style={styles.successTitle}>Payment Successful!</Text>
                <Text style={styles.successMessage}>
                  Your booking has been confirmed. You will receive a confirmation email shortly.
                </Text>
                <TouchableOpacity
                  style={styles.successButton}
                  onPress={() => setShowSuccessModal(false)}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={COLORS.primaryGradient}
                    style={styles.successButtonGradient}
                  >
                    <Text style={styles.successButtonText}>Done</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </BlurView>
          </View>
        </Modal>
      </Animated.View>
    </SafeAreaView>
  );
};

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingBottom: SPACING['2xl'],
  },

  // =============================================
  // HEADER
  // =============================================

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    paddingTop: SPACING['2xl'],
    paddingBottom: SPACING['lg'],
    backgroundColor: COLORS.white,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  headerRight: {
    width: 40,
    height: 40,
  },

  // =============================================
  // BOOKING SUMMARY
  // =============================================

  summaryCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING['2xl'],
    padding: SPACING['xl'],
    borderRadius: 16,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: SPACING['xl'],
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },

  summaryHotelInfo: {
    flex: 1,
  },

  summaryHotelName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  summaryRoomName: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  summaryBookingId: {
    fontSize: 12,
    color: COLORS.textLight,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },

  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },

  summaryDates: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },

  summaryDateItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  summaryDateDivider: {
    width: 1,
    height: 36,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
  },

  summaryDateLabel: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  summaryDateValue: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  summaryDetails: {
    flexDirection: 'row',
    gap: SPACING['2xl'],
  },

  summaryDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  summaryDetailText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  // =============================================
  // PAYMENT METHODS
  // =============================================

  methodsContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING['xl'],
  },

  methodsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  methodOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    borderWidth: 2,
    borderColor: COLORS.border,
  },

  methodOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '05',
  },

  methodOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  methodIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  methodIconWrapperActive: {
    backgroundColor: COLORS.primary,
  },

  methodOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  // =============================================
  // SAVED CARDS
  // =============================================

  cardsContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING['xl'],
  },

  cardsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  cardsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  addCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  addCardText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.primary,
  },

  cardItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    borderWidth: 2,
    borderColor: COLORS.border,
  },

  cardItemActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '05',
  },

  cardItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  cardTypeIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardType: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  cardNumber: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  cardExpiry: {
    fontSize: 12,
    color: COLORS.textLight,
  },

  cardItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  defaultBadge: {
    backgroundColor: COLORS.success + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },

  defaultBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.success,
  },

  // =============================================
  // PRICE BREAKDOWN
  // =============================================

  priceContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING['2xl'],
    padding: SPACING['xl'],
    borderRadius: 16,
    marginBottom: SPACING['xl'],
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },

  priceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },

  priceLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  priceValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  priceDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },

  priceTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priceTotalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  priceTotalValue: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
  },

  // =============================================
  // PAYMENT BUTTON
  // =============================================

  paymentButton: {
    marginHorizontal: SPACING['2xl'],
    borderRadius: 14,
    overflow: 'hidden',
  },

  paymentButtonDisabled: {
    opacity: 0.7,
  },

  paymentButtonGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  paymentButtonLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  paymentButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // ADD CARD MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  modalBlur: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  addCardModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
    maxHeight: height * 0.92,
  },

  addCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING['xl'],
  },

  addCardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  addCardClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  addCardForm: {
    paddingBottom: SPACING.md,
  },

  cardPreview: {
    marginBottom: SPACING['xl'],
    borderRadius: 16,
    overflow: 'hidden',
  },

  cardPreviewGradient: {
    padding: SPACING['xl'],
    height: 180,
    justifyContent: 'space-between',
  },

  cardPreviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  cardPreviewType: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  cardPreviewNumber: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 2,
  },

  cardPreviewBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cardPreviewLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 2,
  },

  cardPreviewValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.white,
  },

  formGroup: {
    marginBottom: SPACING.md,
  },

  formGroupHalf: {
    flex: 1,
    marginRight: SPACING.sm,
  },

  formRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },

  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },

  formInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },

  formIcon: {
    marginRight: SPACING.sm,
  },

  formInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    paddingVertical: Platform.OS === 'ios' ? SPACING.md : SPACING.sm,
  },

  saveCardToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING['xl'],
  },

  saveCardCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveCardCheckboxActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  saveCardText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  addCardSubmit: {
    borderRadius: 14,
    overflow: 'hidden',
  },

  addCardSubmitGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  addCardSubmitText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // SUCCESS MODAL
  // =============================================

  successModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  successModalBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  successModal: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: SPACING['3xl'],
    width: width * 0.85,
    alignItems: 'center',
  },

  successIconWrapper: {
    marginBottom: SPACING['xl'],
  },

  successIconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  successMessage: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING['xl'],
  },

  successButton: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
  },

  successButtonGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  successButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // MISC
  // =============================================

  footerSpacing: {
    height: 40,
  },
});

export default PaymentScreen;