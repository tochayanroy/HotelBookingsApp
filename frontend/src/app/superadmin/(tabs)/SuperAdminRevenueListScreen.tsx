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
  FlatList,
  Modal,
  Alert,
  RefreshControl,
  TextInput,
  ActivityIndicator,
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
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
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

const REVENUE_DATA = [
  {
    id: 'h1',
    name: 'Beach Paradise Resort',
    admin: 'Lisa Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/women/46.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    totalRevenue: 16173,
    monthlyRevenue: [
      { month: 'Jan', amount: 1200 },
      { month: 'Feb', amount: 1450 },
      { month: 'Mar', amount: 1100 },
      { month: 'Apr', amount: 1800 },
      { month: 'May', amount: 2100 },
      { month: 'Jun', amount: 2500 },
      { month: 'Jul', amount: 2800 },
      { month: 'Aug', amount: 2300 },
      { month: 'Sep', amount: 1600 },
      { month: 'Oct', amount: 1900 },
      { month: 'Nov', amount: 1423 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 234,
    rating: 4.9,
    status: 'active',
    growth: '+23%',
    trend: 'up',
    rooms: 150,
    occupancyRate: 78,
    averageDailyRate: 189,
    revenueByRoomType: [
      { type: 'Overwater Bungalow', revenue: 8994, bookings: 15 },
      { type: 'Beachfront Villa', revenue: 7179, bookings: 9 },
    ],
  },
  {
    id: 'h2',
    name: 'Grand Plaza Hotel',
    admin: 'John Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    totalRevenue: 5980,
    monthlyRevenue: [
      { month: 'Jan', amount: 800 },
      { month: 'Feb', amount: 900 },
      { month: 'Mar', amount: 700 },
      { month: 'Apr', amount: 1000 },
      { month: 'May', amount: 1200 },
      { month: 'Jun', amount: 1400 },
      { month: 'Jul', amount: 1600 },
      { month: 'Aug', amount: 1300 },
      { month: 'Sep', amount: 900 },
      { month: 'Oct', amount: 1100 },
      { month: 'Nov', amount: 980 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 98,
    rating: 4.8,
    status: 'active',
    growth: '+12%',
    trend: 'up',
    rooms: 120,
    occupancyRate: 65,
    averageDailyRate: 199,
    revenueByRoomType: [
      { type: 'Deluxe King Room', revenue: 3588, bookings: 12 },
      { type: 'Executive Suite', revenue: 2392, bookings: 8 },
    ],
  },
  {
    id: 'h3',
    name: 'Ocean View Resort',
    admin: 'Sarah Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    totalRevenue: 8979,
    monthlyRevenue: [
      { month: 'Jan', amount: 900 },
      { month: 'Feb', amount: 1000 },
      { month: 'Mar', amount: 800 },
      { month: 'Apr', amount: 1200 },
      { month: 'May', amount: 1500 },
      { month: 'Jun', amount: 1700 },
      { month: 'Jul', amount: 1900 },
      { month: 'Aug', amount: 1600 },
      { month: 'Sep', amount: 1100 },
      { month: 'Oct', amount: 1300 },
      { month: 'Nov', amount: 979 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 156,
    rating: 4.9,
    status: 'active',
    growth: '+18%',
    trend: 'up',
    rooms: 85,
    occupancyRate: 72,
    averageDailyRate: 209,
    revenueByRoomType: [
      { type: 'Ocean View Suite', revenue: 6885, bookings: 15 },
      { type: 'Beachfront Bungalow', revenue: 2094, bookings: 6 },
    ],
  },
  {
    id: 'h4',
    name: 'City Central Hotel',
    admin: 'Mike Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    totalRevenue: 3186,
    monthlyRevenue: [
      { month: 'Jan', amount: 400 },
      { month: 'Feb', amount: 500 },
      { month: 'Mar', amount: 350 },
      { month: 'Apr', amount: 600 },
      { month: 'May', amount: 700 },
      { month: 'Jun', amount: 800 },
      { month: 'Jul', amount: 900 },
      { month: 'Aug', amount: 750 },
      { month: 'Sep', amount: 500 },
      { month: 'Oct', amount: 600 },
      { month: 'Nov', amount: 486 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 67,
    rating: 4.5,
    status: 'active',
    growth: '+8%',
    trend: 'up',
    rooms: 95,
    occupancyRate: 55,
    averageDailyRate: 159,
    revenueByRoomType: [
      { type: 'Executive Room', revenue: 2390, bookings: 10 },
      { type: 'Standard Double Room', revenue: 796, bookings: 4 },
    ],
  },
  {
    id: 'h5',
    name: 'Mountain Lodge',
    admin: 'John Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    totalRevenue: 1945,
    monthlyRevenue: [
      { month: 'Jan', amount: 300 },
      { month: 'Feb', amount: 350 },
      { month: 'Mar', amount: 250 },
      { month: 'Apr', amount: 400 },
      { month: 'May', amount: 500 },
      { month: 'Jun', amount: 600 },
      { month: 'Jul', amount: 650 },
      { month: 'Aug', amount: 550 },
      { month: 'Sep', amount: 350 },
      { month: 'Oct', amount: 450 },
      { month: 'Nov', amount: 345 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 34,
    rating: 4.7,
    status: 'inactive',
    growth: '-5%',
    trend: 'down',
    rooms: 45,
    occupancyRate: 48,
    averageDailyRate: 179,
    revenueByRoomType: [
      { type: 'Deluxe Mountain Room', revenue: 1945, bookings: 5 },
    ],
  },
  {
    id: 'h6',
    name: 'Historic Downtown Inn',
    admin: 'David Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/men/47.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    totalRevenue: 747,
    monthlyRevenue: [
      { month: 'Jan', amount: 100 },
      { month: 'Feb', amount: 120 },
      { month: 'Mar', amount: 90 },
      { month: 'Apr', amount: 150 },
      { month: 'May', amount: 180 },
      { month: 'Jun', amount: 200 },
      { month: 'Jul', amount: 220 },
      { month: 'Aug', amount: 190 },
      { month: 'Sep', amount: 130 },
      { month: 'Oct', amount: 160 },
      { month: 'Nov', amount: 147 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 18,
    rating: 4.4,
    status: 'active',
    growth: '+3%',
    trend: 'up',
    rooms: 65,
    occupancyRate: 35,
    averageDailyRate: 149,
    revenueByRoomType: [
      { type: 'Deluxe Room', revenue: 747, bookings: 3 },
    ],
  },
  {
    id: 'h7',
    name: 'Sunset Paradise Resort',
    admin: 'Sarah Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    totalRevenue: 0,
    monthlyRevenue: [
      { month: 'Jan', amount: 0 },
      { month: 'Feb', amount: 0 },
      { month: 'Mar', amount: 0 },
      { month: 'Apr', amount: 0 },
      { month: 'May', amount: 0 },
      { month: 'Jun', amount: 0 },
      { month: 'Jul', amount: 0 },
      { month: 'Aug', amount: 0 },
      { month: 'Sep', amount: 0 },
      { month: 'Oct', amount: 0 },
      { month: 'Nov', amount: 0 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 0,
    rating: 0,
    status: 'pending',
    growth: '0%',
    trend: 'neutral',
    rooms: 200,
    occupancyRate: 0,
    averageDailyRate: 0,
    revenueByRoomType: [],
  },
  {
    id: 'h8',
    name: 'Royal Garden Hotel',
    admin: 'Mike Admin',
    adminAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    totalRevenue: 0,
    monthlyRevenue: [
      { month: 'Jan', amount: 0 },
      { month: 'Feb', amount: 0 },
      { month: 'Mar', amount: 0 },
      { month: 'Apr', amount: 0 },
      { month: 'May', amount: 0 },
      { month: 'Jun', amount: 0 },
      { month: 'Jul', amount: 0 },
      { month: 'Aug', amount: 0 },
      { month: 'Sep', amount: 0 },
      { month: 'Oct', amount: 0 },
      { month: 'Nov', amount: 0 },
      { month: 'Dec', amount: 0 },
    ],
    bookings: 0,
    rating: 0,
    status: 'inactive',
    growth: '0%',
    trend: 'neutral',
    rooms: 80,
    occupancyRate: 0,
    averageDailyRate: 0,
    revenueByRoomType: [],
  },
];

// =============================================
// COMPONENT
// =============================================

interface SuperAdminRevenueListScreenProps {
  navigation?: any;
  onHotelPress?: (hotelId: string) => void;
}

const SuperAdminRevenueListScreen: React.FC<SuperAdminRevenueListScreenProps> = ({
  navigation,
  onHotelPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [revenueData, setRevenueData] = useState(REVENUE_DATA);
  const [filteredData, setFilteredData] = useState(REVENUE_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('monthly');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [sortBy, setSortBy] = useState<'revenue' | 'bookings' | 'rating'>('revenue');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    fadeAnim.value = withTiming(1, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    slideAnim.value = withTiming(0, {
      duration: 500,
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

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);

  const handleSearch = useCallback((text: string) => {
    setSearchQuery(text);
    applyFilters(text, selectedFilter);
  }, [selectedFilter]);

  const handleFilterChange = useCallback((filter: string) => {
    setSelectedFilter(filter);
    applyFilters(searchQuery, filter);
  }, [searchQuery]);

  const applyFilters = useCallback((search: string, filter: string) => {
    let filtered = revenueData;

    // Search filter
    if (search.trim()) {
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.admin.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status filter
    if (filter !== 'all') {
      filtered = filtered.filter(hotel => hotel.status === filter);
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let aVal = 0, bVal = 0;
      if (sortBy === 'revenue') {
        aVal = a.totalRevenue;
        bVal = b.totalRevenue;
      } else if (sortBy === 'bookings') {
        aVal = a.bookings;
        bVal = b.bookings;
      } else if (sortBy === 'rating') {
        aVal = a.rating;
        bVal = b.rating;
      }
      return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
    });

    setFilteredData(filtered);
  }, [revenueData, sortBy, sortOrder]);

  const handleSort = useCallback((type: 'revenue' | 'bookings' | 'rating') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(type);
      setSortOrder('desc');
    }
  }, [sortBy, sortOrder]);

  const handleHotelPress = useCallback((hotel: any) => {
    setSelectedHotel(hotel);
    setShowDetailModal(true);
    onHotelPress?.(hotel.id);
  }, [onHotelPress]);

  const getFilterCounts = useCallback(() => {
    return {
      all: revenueData.length,
      active: revenueData.filter(h => h.status === 'active').length,
      inactive: revenueData.filter(h => h.status === 'inactive').length,
      pending: revenueData.filter(h => h.status === 'pending').length,
    };
  }, [revenueData]);

  const getTotalRevenue = useCallback(() => {
    return revenueData.reduce((sum, hotel) => sum + hotel.totalRevenue, 0);
  }, [revenueData]);

  const getTotalBookings = useCallback(() => {
    return revenueData.reduce((sum, hotel) => sum + hotel.bookings, 0);
  }, [revenueData]);

  const getAverageRevenue = useCallback(() => {
    const total = getTotalRevenue();
    const count = revenueData.filter(h => h.totalRevenue > 0).length;
    return count > 0 ? Math.round(total / count) : 0;
  }, [revenueData]);

  const getTopHotel = useCallback(() => {
    const sorted = [...revenueData].sort((a, b) => b.totalRevenue - a.totalRevenue);
    return sorted.length > 0 ? sorted[0] : null;
  }, [revenueData]);

  const getRankIcon = (index: number) => {
    if (index === 0) return '🏆';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  };

  const getRankColor = (index: number) => {
    if (index === 0) return COLORS.gold;
    if (index === 1) return COLORS.silver;
    if (index === 2) return COLORS.bronze;
    return COLORS.textLight;
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`;
    }
    return `$${amount}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return COLORS.success;
      case 'inactive': return COLORS.error;
      case 'pending': return COLORS.pending;
      default: return COLORS.textLight;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return 'checkmark-circle';
      case 'inactive': return 'close-circle';
      case 'pending': return 'time-outline';
      default: return 'help-circle-outline';
    }
  };

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const renderFilterButton = (label: string, value: string, count: number) => {
    const isSelected = selectedFilter === value;
    const statusColor = value === 'all' ? COLORS.primary : getStatusColor(value);
    
    return (
      <TouchableOpacity
        style={[
          styles.filterButton,
          isSelected && styles.filterButtonSelected,
          isSelected && { borderColor: statusColor },
        ]}
        onPress={() => handleFilterChange(value)}
        activeOpacity={0.7}
      >
        <View style={[styles.filterDot, { backgroundColor: statusColor }]} />
        <Text style={[styles.filterText, isSelected && styles.filterTextSelected]}>
          {label}
        </Text>
        <View style={styles.filterCount}>
          <Text style={styles.filterCountText}>{count}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSortButton = (label: string, type: 'revenue' | 'bookings' | 'rating') => {
    const isActive = sortBy === type;
    return (
      <TouchableOpacity
        style={[styles.sortButton, isActive && styles.sortButtonActive]}
        onPress={() => handleSort(type)}
        activeOpacity={0.7}
      >
        <Text style={[styles.sortButtonText, isActive && styles.sortButtonTextActive]}>
          {label}
        </Text>
        {isActive && (
          <Ionicons
            name={sortOrder === 'desc' ? 'arrow-down' : 'arrow-up'}
            size={14}
            color={COLORS.primary}
          />
        )}
      </TouchableOpacity>
    );
  };

  const renderRevenueItem = ({ item, index }: { item: typeof REVENUE_DATA[0], index: number }) => {
    const statusColor = getStatusColor(item.status);
    const isTopPerformer = index < 3 && item.totalRevenue > 0;
    
    return (
      <Animated.View
        entering={FadeInDown.delay(index * 50).springify()}
        style={[
          styles.revenueCard,
          isTopPerformer && styles.revenueCardTop,
        ]}
      >
        <TouchableOpacity
          style={styles.revenueCardTouchable}
          onPress={() => handleHotelPress(item)}
          activeOpacity={0.9}
        >
          <View style={styles.revenueCardHeader}>
            <View style={styles.revenueRank}>
              <Text style={[styles.revenueRankText, { color: getRankColor(index) }]}>
                {getRankIcon(index)}
              </Text>
            </View>
            <Image source={{ uri: item.thumbnail }} style={styles.revenueThumbnail} />
            <View style={styles.revenueInfo}>
              <Text style={styles.revenueName} numberOfLines={1}>
                {item.name}
              </Text>
              <View style={styles.revenueAdmin}>
                <Image source={{ uri: item.adminAvatar }} style={styles.revenueAdminAvatar} />
                <Text style={styles.revenueAdminName}>{item.admin}</Text>
              </View>
            </View>
            <View style={[styles.revenueStatus, { backgroundColor: statusColor + '15' }]}>
              <Ionicons name={getStatusIcon(item.status)} size={12} color={statusColor} />
              <Text style={[styles.revenueStatusText, { color: statusColor }]}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Text>
            </View>
          </View>

          <View style={styles.revenueStats}>
            <View style={styles.revenueStat}>
              <Text style={styles.revenueStatValue}>
                ${item.totalRevenue.toLocaleString()}
              </Text>
              <Text style={styles.revenueStatLabel}>Total Revenue</Text>
            </View>
            <View style={styles.revenueStatDivider} />
            <View style={styles.revenueStat}>
              <Text style={styles.revenueStatValue}>{item.bookings}</Text>
              <Text style={styles.revenueStatLabel}>Bookings</Text>
            </View>
            <View style={styles.revenueStatDivider} />
            <View style={styles.revenueStat}>
              <Text style={styles.revenueStatValue}>{item.rating || 'N/A'}</Text>
              <Text style={styles.revenueStatLabel}>Rating</Text>
            </View>
          </View>

          <View style={styles.revenueMetrics}>
            <View style={styles.revenueMetric}>
              <Ionicons name="bed-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.revenueMetricText}>{item.rooms} Rooms</Text>
            </View>
            <View style={styles.revenueMetric}>
              <Ionicons name="trending-up" size={14} color={COLORS.textLight} />
              <Text style={styles.revenueMetricText}>{item.occupancyRate}% Occupancy</Text>
            </View>
            <View style={styles.revenueMetric}>
              <Ionicons name="cash-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.revenueMetricText}>${item.averageDailyRate}/night</Text>
            </View>
            <View style={[styles.revenueGrowth, 
              item.trend === 'up' ? styles.revenueGrowthUp : 
              item.trend === 'down' ? styles.revenueGrowthDown : 
              styles.revenueGrowthNeutral
            ]}>
              <Ionicons 
                name={item.trend === 'up' ? 'trending-up' : item.trend === 'down' ? 'trending-down' : 'remove'}
                size={14} 
                color={item.trend === 'up' ? COLORS.success : item.trend === 'down' ? COLORS.error : COLORS.textLight}
              />
              <Text style={[
                styles.revenueGrowthText,
                item.trend === 'up' ? styles.revenueGrowthUpText : 
                item.trend === 'down' ? styles.revenueGrowthDownText : 
                styles.revenueGrowthNeutralText
              ]}>
                {item.growth}
              </Text>
            </View>
          </View>

          {/* Mini progress bar for revenue */}
          <View style={styles.revenueProgressBar}>
            <View 
              style={[
                styles.revenueProgressFill,
                { 
                  width: `${Math.min((item.totalRevenue / (getTopHotel()?.totalRevenue || 1)) * 100, 100)}%`,
                  backgroundColor: isTopPerformer ? COLORS.primary : COLORS.primaryLight
                }
              ]} 
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderDetailModal = () => {
    if (!selectedHotel) return null;

    const maxRevenue = Math.max(...selectedHotel.monthlyRevenue.map((m: any) => m.amount), 1);
    const totalMonths = selectedHotel.monthlyRevenue.filter((m: any) => m.amount > 0).length;

    return (
      <Modal
        visible={showDetailModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDetailModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowDetailModal(false)}
        >
          <BlurView intensity={30} style={styles.modalBlur}>
            <View style={styles.detailModal}>
              <View style={styles.detailModalHeader}>
                <View style={styles.detailModalTitleContainer}>
                  <Image source={{ uri: selectedHotel.thumbnail }} style={styles.detailModalImage} />
                  <View style={styles.detailModalInfo}>
                    <Text style={styles.detailModalName}>{selectedHotel.name}</Text>
                    <View style={styles.detailModalAdmin}>
                      <Image source={{ uri: selectedHotel.adminAvatar }} style={styles.detailModalAdminAvatar} />
                      <Text style={styles.detailModalAdminName}>{selectedHotel.admin}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.detailModalClose}
                  onPress={() => setShowDetailModal(false)}
                >
                  <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.detailModalContent} showsVerticalScrollIndicator={false}>
                {/* Summary Stats */}
                <View style={styles.detailStats}>
                  <View style={styles.detailStat}>
                    <Text style={styles.detailStatValue}>${selectedHotel.totalRevenue.toLocaleString()}</Text>
                    <Text style={styles.detailStatLabel}>Total Revenue</Text>
                  </View>
                  <View style={styles.detailStatDivider} />
                  <View style={styles.detailStat}>
                    <Text style={styles.detailStatValue}>{selectedHotel.bookings}</Text>
                    <Text style={styles.detailStatLabel}>Total Bookings</Text>
                  </View>
                  <View style={styles.detailStatDivider} />
                  <View style={styles.detailStat}>
                    <Text style={styles.detailStatValue}>{selectedHotel.rating || 'N/A'}</Text>
                    <Text style={styles.detailStatLabel}>Rating</Text>
                  </View>
                </View>

                {/* Monthly Revenue Breakdown */}
                <Text style={styles.detailSectionTitle}>Monthly Revenue</Text>
                <View style={styles.monthlyChart}>
                  {selectedHotel.monthlyRevenue.map((month: any, index: number) => {
                    const height = month.amount > 0 ? (month.amount / maxRevenue) * 120 : 4;
                    return (
                      <View key={index} style={styles.monthlyBarContainer}>
                        <View style={styles.monthlyBarWrapper}>
                          <View 
                            style={[
                              styles.monthlyBar,
                              { 
                                height: Math.max(height, 4),
                                backgroundColor: month.amount > 0 ? COLORS.primary : COLORS.border
                              }
                            ]} 
                          />
                          {month.amount > 0 && (
                            <Text style={styles.monthlyBarValue}>${month.amount}</Text>
                          )}
                        </View>
                        <Text style={styles.monthlyBarLabel}>{month.month}</Text>
                      </View>
                    );
                  })}
                </View>

                {/* Revenue by Room Type */}
                {selectedHotel.revenueByRoomType.length > 0 && (
                  <>
                    <Text style={styles.detailSectionTitle}>Revenue by Room Type</Text>
                    {selectedHotel.revenueByRoomType.map((room: any, index: number) => (
                      <View key={index} style={styles.roomRevenueCard}>
                        <View style={styles.roomRevenueInfo}>
                          <Text style={styles.roomRevenueName}>{room.type}</Text>
                          <Text style={styles.roomRevenueBookings}>{room.bookings} bookings</Text>
                        </View>
                        <Text style={styles.roomRevenueAmount}>${room.revenue.toLocaleString()}</Text>
                      </View>
                    ))}
                  </>
                )}

                {/* Additional Metrics */}
                <View style={styles.detailMetrics}>
                  <View style={styles.detailMetric}>
                    <Text style={styles.detailMetricValue}>{selectedHotel.rooms}</Text>
                    <Text style={styles.detailMetricLabel}>Total Rooms</Text>
                  </View>
                  <View style={styles.detailMetric}>
                    <Text style={styles.detailMetricValue}>{selectedHotel.occupancyRate}%</Text>
                    <Text style={styles.detailMetricLabel}>Occupancy Rate</Text>
                  </View>
                  <View style={styles.detailMetric}>
                    <Text style={styles.detailMetricValue}>${selectedHotel.averageDailyRate}</Text>
                    <Text style={styles.detailMetricLabel}>Avg Daily Rate</Text>
                  </View>
                  <View style={styles.detailMetric}>
                    <Text style={styles.detailMetricValue}>{totalMonths}</Text>
                    <Text style={styles.detailMetricLabel}>Active Months</Text>
                  </View>
                </View>
              </ScrollView>
            </View>
          </BlurView>
        </TouchableOpacity>
      </Modal>
    );
  };

  // =============================================
  // RENDER
  // =============================================

  const counts = getFilterCounts();
  const totalRevenue = getTotalRevenue();
  const totalBookings = getTotalBookings();
  const avgRevenue = getAverageRevenue();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Revenue Dashboard</Text>
            <Text style={styles.headerSubtitle}>Super Admin</Text>
          </View>
          <View style={styles.headerStats}>
            <View style={styles.headerStat}>
              <Text style={styles.headerStatValue}>${totalRevenue.toLocaleString()}</Text>
              <Text style={styles.headerStatLabel}>Total Revenue</Text>
            </View>
          </View>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: COLORS.primary + '15' }]}>
              <Ionicons name="cash-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.summaryValue}>${totalRevenue.toLocaleString()}</Text>
            <Text style={styles.summaryLabel}>Total Revenue</Text>
          </View>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: COLORS.success + '15' }]}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.success} />
            </View>
            <Text style={styles.summaryValue}>{totalBookings}</Text>
            <Text style={styles.summaryLabel}>Total Bookings</Text>
          </View>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: COLORS.warning + '15' }]}>
              <Ionicons name="trending-up" size={20} color={COLORS.warning} />
            </View>
            <Text style={styles.summaryValue}>${avgRevenue.toLocaleString()}</Text>
            <Text style={styles.summaryLabel}>Avg/Hotel</Text>
          </View>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: COLORS.info + '15' }]}>
              <Ionicons name="business-outline" size={20} color={COLORS.info} />
            </View>
            <Text style={styles.summaryValue}>{revenueData.length}</Text>
            <Text style={styles.summaryLabel}>Total Hotels</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search hotels, admins..."
              placeholderTextColor={COLORS.placeholder}
              value={searchQuery}
              onChangeText={handleSearch}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => handleSearch('')}>
                <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderFilterButton('All', 'all', counts.all)}
            {renderFilterButton('Active', 'active', counts.active)}
            {renderFilterButton('Inactive', 'inactive', counts.inactive)}
            {renderFilterButton('Pending', 'pending', counts.pending)}
          </ScrollView>
        </View>

        {/* Sort Buttons */}
        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          {renderSortButton('Revenue', 'revenue')}
          {renderSortButton('Bookings', 'bookings')}
          {renderSortButton('Rating', 'rating')}
        </View>

        {/* Revenue List */}
        <FlatList
          data={filteredData}
          renderItem={renderRevenueItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="cash-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyStateTitle}>No Revenue Data</Text>
              <Text style={styles.emptyStateDescription}>
                Try adjusting your search or filters
              </Text>
            </View>
          }
        />

        {/* Detail Modal */}
        {renderDetailModal()}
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
  },

  // =============================================
  // HEADER
  // =============================================

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING['2xl'],
    paddingTop: Platform.OS === 'ios' ? SPACING.sm : SPACING.md,
    paddingBottom: SPACING.md,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  headerSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  headerStats: {
    alignItems: 'flex-end',
  },

  headerStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },

  headerStatLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  // =============================================
  // SUMMARY
  // =============================================

  summaryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.md,
  },

  summaryCard: {
    flex: 1,
    minWidth: (width - 64 - SPACING.sm * 3) / 4,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },

  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  summaryLabel: {
    fontSize: 9,
    color: COLORS.textSecondary,
    marginTop: 1,
  },

  // =============================================
  // SEARCH
  // =============================================

  searchContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.md,
  },

  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
    paddingVertical: Platform.OS === 'ios' ? SPACING.sm : 0,
  },

  // =============================================
  // FILTERS
  // =============================================

  filtersContainer: {
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING['2xl'],
  },

  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
    marginRight: SPACING.sm,
  },

  filterButtonSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },

  filterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  filterText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  filterTextSelected: {
    color: COLORS.primary,
  },

  filterCount: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },

  filterCountText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  // =============================================
  // SORT
  // =============================================

  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },

  sortLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginRight: 4,
  },

  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },

  sortButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },

  sortButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  sortButtonTextActive: {
    color: COLORS.primary,
  },

  // =============================================
  // REVENUE LIST
  // =============================================

  listContainer: {
    paddingHorizontal: SPACING['2xl'],
    paddingBottom: SPACING['4xl'],
  },

  revenueCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: SPACING.md,
  },

  revenueCardTop: {
    borderColor: COLORS.primary + '40',
    borderWidth: 2,
  },

  revenueCardTouchable: {
    flex: 1,
  },

  revenueCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.sm,
  },

  revenueRank: {
    width: 28,
    alignItems: 'center',
  },

  revenueRankText: {
    fontSize: 16,
    fontWeight: '700',
  },

  revenueThumbnail: {
    width: 50,
    height: 50,
    borderRadius: 8,
    resizeMode: 'cover',
  },

  revenueInfo: {
    flex: 1,
  },

  revenueName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  revenueAdmin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },

  revenueAdminAvatar: {
    width: 16,
    height: 16,
    borderRadius: 8,
    resizeMode: 'cover',
  },

  revenueAdminName: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  revenueStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 12,
    gap: 3,
  },

  revenueStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },

  revenueStats: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
  },

  revenueStat: {
    flex: 1,
    alignItems: 'center',
  },

  revenueStatValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  revenueStatLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 1,
  },

  revenueStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },

  revenueMetrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.md,
  },

  revenueMetric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  revenueMetricText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  revenueGrowth: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  revenueGrowthUp: {
    backgroundColor: COLORS.success + '15',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
  },

  revenueGrowthDown: {
    backgroundColor: COLORS.error + '15',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
  },

  revenueGrowthNeutral: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
  },

  revenueGrowthText: {
    fontSize: 11,
    fontWeight: '600',
  },

  revenueGrowthUpText: {
    color: COLORS.success,
  },

  revenueGrowthDownText: {
    color: COLORS.error,
  },

  revenueGrowthNeutralText: {
    color: COLORS.textLight,
  },

  revenueProgressBar: {
    height: 3,
    backgroundColor: COLORS.border,
    width: '100%',
  },

  revenueProgressFill: {
    height: '100%',
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },

  // =============================================
  // EMPTY STATE
  // =============================================

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING['5xl'],
  },

  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
  },

  emptyStateDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },

  // =============================================
  // DETAIL MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  modalBlur: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  detailModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    maxHeight: height * 0.9,
  },

  detailModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.lg,
  },

  detailModalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },

  detailModalImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    resizeMode: 'cover',
  },

  detailModalInfo: {
    flex: 1,
  },

  detailModalName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  detailModalAdmin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },

  detailModalAdminAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    resizeMode: 'cover',
  },

  detailModalAdminName: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  detailModalClose: {
    padding: 4,
  },

  detailModalContent: {
    maxHeight: height * 0.7,
  },

  detailStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },

  detailStat: {
    flex: 1,
    alignItems: 'center',
  },

  detailStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  detailStatLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
  },

  detailStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },

  detailSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  monthlyChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  monthlyBarContainer: {
    alignItems: 'center',
    flex: 1,
  },

  monthlyBarWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 140,
  },

  monthlyBar: {
    width: 16,
    borderRadius: 8,
    minHeight: 4,
  },

  monthlyBarValue: {
    fontSize: 8,
    color: COLORS.textLight,
    marginTop: 2,
  },

  monthlyBarLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 4,
  },

  roomRevenueCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },

  roomRevenueInfo: {
    flex: 1,
  },

  roomRevenueName: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  roomRevenueBookings: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 1,
  },

  roomRevenueAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },

  detailMetrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },

  detailMetric: {
    flex: 1,
    minWidth: (width - 64 - SPACING.sm * 3) / 4,
    backgroundColor: COLORS.background,
    padding: SPACING.sm,
    borderRadius: 10,
    alignItems: 'center',
  },

  detailMetricValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  detailMetricLabel: {
    fontSize: 9,
    color: COLORS.textLight,
    marginTop: 1,
  },
});

export default SuperAdminRevenueListScreen;