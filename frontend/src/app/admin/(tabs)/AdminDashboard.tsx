import React, { useState, useCallback, useEffect } from 'react';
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
  RefreshControl,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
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
import { useNavigation } from '@react-navigation/native';
import { router } from 'expo-router'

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
  success: '#2ECC71',
  warning: '#F39C12',
  error: '#E74C3C',
  info: '#3498DB',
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
// DUMMY DATA
// =============================================

const QUICK_STATS = [
  {
    id: '1',
    title: 'Total Hotels',
    value: '156',
    icon: 'business-outline',
    color: COLORS.primary,
    bgColor: COLORS.primary + '15',
    change: '+12%',
    trend: 'up',
  },
  {
    id: '2',
    title: 'Total Users',
    value: '2,847',
    icon: 'people-outline',
    color: COLORS.success,
    bgColor: COLORS.success + '15',
    change: '+8%',
    trend: 'up',
  },
  {
    id: '3',
    title: 'Total Bookings',
    value: '1,234',
    icon: 'calendar-outline',
    color: COLORS.warning,
    bgColor: COLORS.warning + '15',
    change: '+23%',
    trend: 'up',
  },
  {
    id: '4',
    title: 'Total Revenue',
    value: '$124,890',
    icon: 'cash-outline',
    color: COLORS.info,
    bgColor: COLORS.info + '15',
    change: '+15%',
    trend: 'up',
  },
];

const RECENT_BOOKINGS = [
  {
    id: 'b1',
    user: 'John Doe',
    hotel: 'Grand Plaza Hotel',
    room: 'Deluxe King Room',
    amount: 299,
    date: '2024-11-20',
    status: 'confirmed',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    id: 'b2',
    user: 'Sarah Johnson',
    hotel: 'Ocean View Resort',
    room: 'Ocean View Suite',
    amount: 459,
    date: '2024-11-19',
    status: 'pending',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    id: 'b3',
    user: 'Michael Chen',
    hotel: 'Mountain Lodge',
    room: 'Deluxe Mountain Room',
    amount: 389,
    date: '2024-11-18',
    status: 'confirmed',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
  {
    id: 'b4',
    user: 'Emily Williams',
    hotel: 'Beach Paradise Resort',
    room: 'Overwater Bungalow',
    amount: 599,
    date: '2024-11-17',
    status: 'cancelled',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
  },
];

const QUICK_ACTIONS = [
  {
    id: '1',
    title: 'Add Hotel',
    icon: 'add-business-outline',
    color: COLORS.primary,
    screen: 'AddHotelScreen',
  },
  {
    id: '2',
    title: 'Add Room',
    icon: 'bed-outline',
    color: COLORS.success,
    screen: 'AddRoomScreen',
  }
];

const PENDING_APPROVALS = [
  {
    id: 'h1',
    name: 'Sunset Paradise Resort',
    location: 'Bali, Indonesia',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    status: 'pending',
    submittedBy: 'Hotel Manager',
    date: '2024-11-20',
  },
  {
    id: 'h2',
    name: 'Royal Garden Hotel',
    location: 'London, UK',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    status: 'pending',
    submittedBy: 'Hotel Manager',
    date: '2024-11-19',
  },
  {
    id: 'h3',
    name: 'Sea Breeze Villa',
    location: 'Phuket, Thailand',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    status: 'pending',
    submittedBy: 'Hotel Manager',
    date: '2024-11-18',
  },
];

// =============================================
// COMPONENT
// =============================================

interface AdminDashboardProps {
  navigation?: any;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ navigation }) => {
  // =============================================
  // STATE
  // =============================================

  const [refreshing, setRefreshing] = useState(false);
  const [adminName, setAdminName] = useState('Admin');
  const [currentTime, setCurrentTime] = useState('');

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    fadeAnim.value = withTiming(1, {
      duration: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    slideAnim.value = withTiming(0, {
      duration: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    // Update time
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setCurrentTime(timeString);

    const interval = setInterval(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setCurrentTime(timeString);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);

  const navigateTo = useCallback((screen: string) => {
    if (navigation) {
      navigation.navigate(screen);
    } else {
      console.log(`Navigate to: ${screen}`);
    }
  }, [navigation]);

  const handleQuickAction = useCallback((action: typeof QUICK_ACTIONS[0]) => {
    router.push(`../${action.screen}`)
  }, [navigateTo]);

  const handleBookingPress = useCallback((bookingId: string) => {
    navigateTo('BookingDetail');
  }, [navigateTo]);

  const handleApproval = useCallback((hotelId: string, action: 'approve' | 'reject') => {
    console.log(`Hotel ${hotelId} ${action}d`);
  }, []);

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return COLORS.success;
      case 'pending':
        return COLORS.warning;
      case 'cancelled':
        return COLORS.error;
      default:
        return COLORS.textLight;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'checkmark-circle';
      case 'pending':
        return 'time-outline';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'help-circle-outline';
    }
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <LinearGradient
        colors={COLORS.primaryGradient}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.adminName}>{adminName}</Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.headerTime}>{currentTime}</Text>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => navigateTo('Notifications')}
              activeOpacity={0.7}
            >
              <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationCount}>5</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => navigateTo('Profile')}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
                style={styles.profileImage}
              />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );

  const renderQuickStats = () => (
    <View style={styles.statsContainer}>
      {QUICK_STATS.map((stat, index) => (
        <Animated.View
          key={stat.id}
          entering={FadeInDown.delay(index * 100).springify()}
          style={[styles.statCard, { backgroundColor: COLORS.white }]}
        >
          <TouchableOpacity
            style={styles.statCardTouchable}
            onPress={() => navigateTo('Analytics')}
            activeOpacity={0.7}
          >
            <View style={[styles.statIconWrapper, { backgroundColor: stat.bgColor }]}>
              <Ionicons name={stat.icon as any} size={22} color={stat.color} />
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statTitle}>{stat.title}</Text>
            <View style={styles.statChange}>
              <Ionicons
                name={stat.trend === 'up' ? 'trending-up' : 'trending-down'}
                size={14}
                color={stat.trend === 'up' ? COLORS.success : COLORS.error}
              />
              <Text
                style={[
                  styles.statChangeText,
                  { color: stat.trend === 'up' ? COLORS.success : COLORS.error },
                ]}
              >
                {stat.change}
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity onPress={() => navigateTo('AllActions')} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.quickActionsGrid}>
        {QUICK_ACTIONS.map((action, index) => (
          <Animated.View
            key={action.id}
            entering={FadeInDown.delay(200 + index * 50).springify()}
            style={styles.quickActionCard}
          >
            <TouchableOpacity
              style={styles.quickActionTouchable}
              onPress={() => handleQuickAction(action)}
              activeOpacity={0.8}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: action.color + '15' }]}>
                <Ionicons name={action.icon as any} size={28} color={action.color} />
              </View>
              <Text style={styles.quickActionTitle}>{action.title}</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </View>
  );

  const renderRecentBookings = () => (
    <View style={styles.recentBookingsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Bookings</Text>
        <TouchableOpacity onPress={() => navigateTo('AllBookings')} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      {RECENT_BOOKINGS.map((booking, index) => (
        <Animated.View
          key={booking.id}
          entering={FadeInDown.delay(300 + index * 100).springify()}
        >
          <TouchableOpacity
            style={styles.bookingCard}
            onPress={() => handleBookingPress(booking.id)}
            activeOpacity={0.8}
          >
            <View style={styles.bookingHeader}>
              <View style={styles.bookingUser}>
                <Image source={{ uri: booking.avatar }} style={styles.bookingAvatar} />
                <View style={styles.bookingUserInfo}>
                  <Text style={styles.bookingUserName}>{booking.user}</Text>
                  <Text style={styles.bookingHotel}>{booking.hotel}</Text>
                </View>
              </View>
              <View style={[styles.bookingStatus, { backgroundColor: getStatusColor(booking.status) + '15' }]}>
                <Ionicons name={getStatusIcon(booking.status)} size={12} color={getStatusColor(booking.status)} />
                <Text style={[styles.bookingStatusText, { color: getStatusColor(booking.status) }]}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </Text>
              </View>
            </View>
            <View style={styles.bookingDetails}>
              <View style={styles.bookingRoom}>
                <Ionicons name="bed-outline" size={14} color={COLORS.textLight} />
                <Text style={styles.bookingRoomText}>{booking.room}</Text>
              </View>
              <View style={styles.bookingDate}>
                <Ionicons name="calendar-outline" size={14} color={COLORS.textLight} />
                <Text style={styles.bookingDateText}>{booking.date}</Text>
              </View>
              <View style={styles.bookingAmount}>
                <Text style={styles.bookingAmountText}>${booking.amount}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </View>
  );

  const renderPendingApprovals = () => (
    <View style={styles.pendingApprovalsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Pending Approvals</Text>
        <TouchableOpacity onPress={() => navigateTo('PendingApprovals')} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      {PENDING_APPROVALS.map((hotel, index) => (
        <Animated.View
          key={hotel.id}
          entering={FadeInDown.delay(400 + index * 100).springify()}
          style={styles.approvalCard}
        >
          <View style={styles.approvalCardHeader}>
            <Image source={{ uri: hotel.image }} style={styles.approvalImage} />
            <View style={styles.approvalInfo}>
              <Text style={styles.approvalName}>{hotel.name}</Text>
              <View style={styles.approvalLocation}>
                <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
                <Text style={styles.approvalLocationText}>{hotel.location}</Text>
              </View>
              <View style={styles.approvalMeta}>
                <View style={styles.approvalRating}>
                  <Ionicons name="star" size={12} color={COLORS.warning} />
                  <Text style={styles.approvalRatingText}>{hotel.rating}</Text>
                </View>
                <Text style={styles.approvalDivider}>•</Text>
                <Text style={styles.approvalDate}>{hotel.date}</Text>
              </View>
            </View>
            <View style={styles.approvalBadge}>
              <Text style={styles.approvalBadgeText}>Pending</Text>
            </View>
          </View>
          <View style={styles.approvalActions}>
            <TouchableOpacity
              style={[styles.approvalButton, styles.approvalReject]}
              onPress={() => handleApproval(hotel.id, 'reject')}
              activeOpacity={0.7}
            >
              <Ionicons name="close" size={18} color={COLORS.white} />
              <Text style={styles.approvalButtonText}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.approvalButton, styles.approvalApprove]}
              onPress={() => handleApproval(hotel.id, 'approve')}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={COLORS.primaryGradient}
                style={styles.approvalGradient}
              >
                <Ionicons name="checkmark" size={18} color={COLORS.white} />
                <Text style={styles.approvalButtonText}>Approve</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Animated.View>
      ))}
    </View>
  );

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.container}>
        {renderHeader()}

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={styles.content}>
            {renderQuickStats()}
            {renderQuickActions()}
            {renderRecentBookings()}
            {renderPendingApprovals()}

            <View style={styles.bottomSpacing} />
          </View>
        </ScrollView>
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
  },

  // =============================================
  // HEADER
  // =============================================

  header: {
    backgroundColor: COLORS.primary,
  },

  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 0 : SPACING.md,
    paddingBottom: SPACING['3xl'],
  },

  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    paddingTop: SPACING.md,
  },

  headerLeft: {
    flex: 1,
  },

  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },

  adminName: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.white,
    marginTop: 2,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  headerTime: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },

  notificationButton: {
    position: 'relative',
  },

  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  notificationCount: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.white,
  },

  profileButton: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 20,
    overflow: 'hidden',
  },

  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    resizeMode: 'cover',
  },

  // =============================================
  // SCROLL VIEW
  // =============================================

  scrollView: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: SPACING['2xl'],
    marginTop: -SPACING['2xl'],
  },

  // =============================================
  // QUICK STATS
  // =============================================

  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING['2xl'],
  },

  statCard: {
    flex: 1,
    minWidth: (width - 64 - SPACING.md) / 2,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  statCardTouchable: {
    alignItems: 'center',
  },

  statIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },

  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  statTitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  statChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 4,
  },

  statChangeText: {
    fontSize: 11,
    fontWeight: '600',
  },

  // =============================================
  // SECTIONS
  // =============================================

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // =============================================
  // QUICK ACTIONS
  // =============================================

  quickActionsContainer: {
    marginBottom: SPACING['2xl'],
  },

  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },

  quickActionCard: {
    width: (width - 64 - SPACING.md * 2) / 3,
  },

  quickActionTouchable: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },

  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },

  quickActionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },

  // =============================================
  // RECENT BOOKINGS
  // =============================================

  recentBookingsContainer: {
    marginBottom: SPACING['2xl'],
  },

  bookingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },

  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },

  bookingUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  bookingAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    resizeMode: 'cover',
  },

  bookingUserInfo: {
    flex: 1,
  },

  bookingUserName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  bookingHotel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
  },

  bookingStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 12,
    gap: 3,
  },

  bookingStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },

  bookingDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  bookingRoom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  bookingRoomText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  bookingDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  bookingDateText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  bookingAmount: {
    backgroundColor: COLORS.primary + '10',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },

  bookingAmountText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },

  // =============================================
  // PENDING APPROVALS
  // =============================================

  pendingApprovalsContainer: {
    marginBottom: SPACING['2xl'],
  },

  approvalCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },

  approvalCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  approvalImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    resizeMode: 'cover',
  },

  approvalInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  approvalName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  approvalLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },

  approvalLocationText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  approvalMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  approvalRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  approvalRatingText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  approvalDivider: {
    fontSize: 12,
    color: COLORS.textLight,
  },

  approvalDate: {
    fontSize: 11,
    color: COLORS.textLight,
  },

  approvalBadge: {
    backgroundColor: COLORS.warning + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 12,
  },

  approvalBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.warning,
  },

  approvalActions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },

  approvalButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },

  approvalApprove: {
    backgroundColor: COLORS.primary,
  },

  approvalReject: {
    backgroundColor: COLORS.error,
  },

  approvalGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  approvalButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.white,
  },

  // =============================================
  // MISC
  // =============================================

  bottomSpacing: {
    height: 40,
  },
});

export default AdminDashboard;
