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
  pending: '#F39C12',
  approved: '#2ECC71',
  rejected: '#E74C3C',
  inactive: '#95A5A6',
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

const SUPER_ADMIN_HOTELS = [
  {
    id: 'h1',
    name: 'Grand Plaza Hotel',
    description: 'Luxury hotel in the heart of New York City with stunning skyline views.',
    contact: '+1 (555) 123-4567',
    address: '123 Broadway, New York, NY 10001',
    location: { latitude: 40.7128, longitude: -74.0060 },
    starRating: 5,
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Parking'],
    policies: ['Check-in: 3:00 PM', 'Check-out: 12:00 PM', 'No pets allowed'],
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
    status: 'approved',
    isActive: true,
    createdAt: '2024-11-01T10:00:00Z',
    updatedAt: '2024-11-15T14:30:00Z',
    totalRooms: 120,
    totalReviews: 1240,
    rating: 4.8,
    admin: {
      id: 'a1',
      name: 'John Admin',
      email: 'john.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
  },
  {
    id: 'h2',
    name: 'Ocean View Resort',
    description: 'Beautiful beachfront resort with private access to the white sandy beach.',
    contact: '+1 (555) 987-6543',
    address: '456 Ocean Drive, Miami, FL 33139',
    location: { latitude: 25.7617, longitude: -80.1918 },
    starRating: 4,
    amenities: ['WiFi', 'Pool', 'Beach', 'Bar', 'Restaurant', 'Spa', 'Water Sports'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 11:00 AM', 'Pets allowed on request'],
    thumbnail: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d'],
    status: 'pending',
    isActive: false,
    createdAt: '2024-11-10T15:20:00Z',
    updatedAt: '2024-11-10T15:20:00Z',
    totalRooms: 85,
    totalReviews: 856,
    rating: 4.9,
    admin: {
      id: 'a2',
      name: 'Sarah Admin',
      email: 'sarah.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  },
  {
    id: 'h3',
    name: 'Mountain Lodge',
    description: 'Cozy mountain retreat with breathtaking views of the Swiss Alps.',
    contact: '+41 44 123 4567',
    address: '789 Alpine Way, Interlaken, Switzerland',
    location: { latitude: 46.6867, longitude: 7.8630 },
    starRating: 4,
    amenities: ['WiFi', 'Spa', 'Restaurant', 'Hiking', 'Skiing', 'Sauna', 'Fireplace'],
    policies: ['Check-in: 4:00 PM', 'Check-out: 10:00 AM', 'No smoking'],
    thumbnail: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4'],
    status: 'rejected',
    isActive: false,
    createdAt: '2024-10-20T09:00:00Z',
    updatedAt: '2024-10-25T16:45:00Z',
    totalRooms: 45,
    totalReviews: 632,
    rating: 4.7,
    admin: {
      id: 'a1',
      name: 'John Admin',
      email: 'john.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
  },
  {
    id: 'h4',
    name: 'City Central Hotel',
    description: 'Modern hotel located in the bustling city center, close to major attractions.',
    contact: '+44 20 1234 5678',
    address: '101 Oxford Street, London, UK',
    location: { latitude: 51.5155, longitude: -0.1417 },
    starRating: 3,
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Business Center', 'Meeting Rooms'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 11:00 AM', 'No pets'],
    thumbnail: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    images: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa'],
    status: 'approved',
    isActive: true,
    createdAt: '2024-11-05T11:30:00Z',
    updatedAt: '2024-11-12T09:15:00Z',
    totalRooms: 95,
    totalReviews: 423,
    rating: 4.5,
    admin: {
      id: 'a3',
      name: 'Mike Admin',
      email: 'mike.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    },
  },
  {
    id: 'h5',
    name: 'Beach Paradise Resort',
    description: 'Tropical paradise with overwater bungalows and crystal clear waters.',
    contact: '+66 76 123 4567',
    address: '456 Beach Road, Phuket, Thailand',
    location: { latitude: 7.9518, longitude: 98.3381 },
    starRating: 5,
    amenities: ['WiFi', 'Pool', 'Beach', 'Spa', 'Restaurant', 'Bar', 'Diving', 'Water Sports'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 12:00 PM', 'No smoking'],
    thumbnail: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    images: ['https://images.unsplash.com/photo-1582719508461-905c673771fd'],
    status: 'pending',
    isActive: false,
    createdAt: '2024-11-18T08:45:00Z',
    updatedAt: '2024-11-18T08:45:00Z',
    totalRooms: 150,
    totalReviews: 789,
    rating: 4.6,
    admin: {
      id: 'a4',
      name: 'Lisa Admin',
      email: 'lisa.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/women/46.jpg',
    },
  },
  {
    id: 'h6',
    name: 'Historic Downtown Inn',
    description: 'Charming historic hotel in the heart of Paris with elegant French decor.',
    contact: '+33 1 2345 6789',
    address: '789 Rue de Rivoli, Paris, France',
    location: { latitude: 48.8566, longitude: 2.3522 },
    starRating: 4,
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Concierge', 'Room Service', 'Library'],
    policies: ['Check-in: 3:00 PM', 'Check-out: 12:00 PM', 'Pets allowed'],
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb'],
    status: 'approved',
    isActive: true,
    createdAt: '2024-10-15T14:00:00Z',
    updatedAt: '2024-11-01T10:30:00Z',
    totalRooms: 65,
    totalReviews: 356,
    rating: 4.4,
    admin: {
      id: 'a5',
      name: 'David Admin',
      email: 'david.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/47.jpg',
    },
  },
  {
    id: 'h7',
    name: 'Sunset Paradise Resort',
    description: 'Stunning sunset views and luxurious accommodations in Bali.',
    contact: '+62 361 123 4567',
    address: '123 Sunset Road, Kuta, Bali',
    location: { latitude: -8.7239, longitude: 115.1754 },
    starRating: 5,
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar', 'Beach Access', 'Water Sports'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 12:00 PM', 'No smoking'],
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4'],
    status: 'pending',
    isActive: false,
    createdAt: '2024-11-20T10:00:00Z',
    updatedAt: '2024-11-20T10:00:00Z',
    totalRooms: 200,
    totalReviews: 1024,
    rating: 4.9,
    admin: {
      id: 'a2',
      name: 'Sarah Admin',
      email: 'sarah.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  },
  {
    id: 'h8',
    name: 'Royal Garden Hotel',
    description: 'Elegant hotel with beautiful gardens and world-class service.',
    contact: '+44 20 9876 5432',
    address: '456 Garden Avenue, London, UK',
    location: { latitude: 51.5074, longitude: -0.1278 },
    starRating: 4,
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Garden', 'Spa', 'Concierge'],
    policies: ['Check-in: 3:00 PM', 'Check-out: 12:00 PM', 'No pets'],
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
    status: 'approved',
    isActive: false,
    createdAt: '2024-09-15T11:00:00Z',
    updatedAt: '2024-10-01T09:00:00Z',
    totalRooms: 80,
    totalReviews: 876,
    rating: 4.7,
    admin: {
      id: 'a3',
      name: 'Mike Admin',
      email: 'mike.admin@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    },
  },
];

const ADMINS = [
  {
    id: 'a1',
    name: 'John Admin',
    email: 'john.admin@email.com',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    hotelCount: 2,
    status: 'active',
    joinDate: '2024-01-15',
  },
  {
    id: 'a2',
    name: 'Sarah Admin',
    email: 'sarah.admin@email.com',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    hotelCount: 2,
    status: 'active',
    joinDate: '2024-02-20',
  },
  {
    id: 'a3',
    name: 'Mike Admin',
    email: 'mike.admin@email.com',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    hotelCount: 2,
    status: 'inactive',
    joinDate: '2024-03-10',
  },
  {
    id: 'a4',
    name: 'Lisa Admin',
    email: 'lisa.admin@email.com',
    avatar: 'https://randomuser.me/api/portraits/women/46.jpg',
    hotelCount: 1,
    status: 'active',
    joinDate: '2024-04-05',
  },
  {
    id: 'a5',
    name: 'David Admin',
    email: 'david.admin@email.com',
    avatar: 'https://randomuser.me/api/portraits/men/47.jpg',
    hotelCount: 1,
    status: 'active',
    joinDate: '2024-05-12',
  },
];

// =============================================
// COMPONENT
// =============================================

interface SuperAdminHotelListProps {
  navigation?: any;
  onHotelPress?: (hotelId: string) => void;
  onAdminPress?: (adminId: string) => void;
}

const SuperAdminHotelList: React.FC<SuperAdminHotelListProps> = ({
  navigation,
  onHotelPress,
  onAdminPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [hotels, setHotels] = useState(SUPER_ADMIN_HOTELS);
  const [filteredHotels, setFilteredHotels] = useState(SUPER_ADMIN_HOTELS);
  const [admins, setAdmins] = useState(ADMINS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedAdmin, setSelectedAdmin] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAdminFilter, setShowAdminFilter] = useState(false);
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [actionModalVisible, setActionModalVisible] = useState(false);
  const [actionType, setActionType] = useState<'active' | 'deactive' | 'delete' | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
    applyFilters(text, selectedFilter, selectedAdmin);
  }, [selectedFilter, selectedAdmin]);

  const handleFilterChange = useCallback((filter: string) => {
    setSelectedFilter(filter);
    applyFilters(searchQuery, filter, selectedAdmin);
  }, [searchQuery, selectedAdmin]);

  const handleAdminFilter = useCallback((adminId: string) => {
    setSelectedAdmin(adminId);
    applyFilters(searchQuery, selectedFilter, adminId);
  }, [searchQuery, selectedFilter]);

  const applyFilters = useCallback((search: string, filter: string, adminId: string) => {
    let filtered = hotels;

    // Search filter
    if (search.trim()) {
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.address.toLowerCase().includes(search.toLowerCase()) ||
        hotel.admin.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status filter
    if (filter !== 'all') {
      filtered = filtered.filter(hotel => hotel.status === filter);
    }

    // Admin filter
    if (adminId !== 'all') {
      filtered = filtered.filter(hotel => hotel.admin.id === adminId);
    }

    setFilteredHotels(filtered);
  }, [hotels]);

  const getFilterCounts = useCallback(() => {
    return {
      all: hotels.length,
      pending: hotels.filter(h => h.status === 'pending').length,
      approved: hotels.filter(h => h.status === 'approved').length,
      rejected: hotels.filter(h => h.status === 'rejected').length,
    };
  }, [hotels]);

  const handleHotelAction = useCallback((hotelId: string, action: 'active' | 'deactive' | 'delete') => {
    setSelectedHotelId(hotelId);
    setActionType(action);
    setActionModalVisible(true);
  }, []);

  const confirmAction = useCallback(async () => {
    if (!selectedHotelId || !actionType) return;

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setHotels(prev => prev.map(hotel => {
        if (hotel.id === selectedHotelId) {
          if (actionType === 'active') {
            return { ...hotel, isActive: true, status: 'approved' };
          } else if (actionType === 'deactive') {
            return { ...hotel, isActive: false };
          } else if (actionType === 'delete') {
            return null;
          }
        }
        return hotel;
      }).filter(Boolean) as typeof hotels);

      setFilteredHotels(prev => prev.map(hotel => {
        if (hotel.id === selectedHotelId) {
          if (actionType === 'active') {
            return { ...hotel, isActive: true, status: 'approved' };
          } else if (actionType === 'deactive') {
            return { ...hotel, isActive: false };
          } else if (actionType === 'delete') {
            return null;
          }
        }
        return hotel;
      }).filter(Boolean) as typeof hotels);

      setActionModalVisible(false);
      setSelectedHotelId(null);
      setActionType(null);

      Alert.alert(
        'Success',
        actionType === 'active' ? 'Hotel activated successfully!' :
        actionType === 'deactive' ? 'Hotel deactivated successfully!' :
        'Hotel deleted successfully!'
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to perform action. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedHotelId, actionType]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return COLORS.success;
      case 'pending': return COLORS.pending;
      case 'rejected': return COLORS.error;
      default: return COLORS.textLight;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return 'checkmark-circle';
      case 'pending': return 'time-outline';
      case 'rejected': return 'close-circle';
      default: return 'help-circle-outline';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <View style={styles.starsRow}>
        {[...Array(fullStars)].map((_, i) => (
          <Ionicons key={`full-${i}`} name="star" size={12} color={COLORS.warning} />
        ))}
        {hasHalfStar && <Ionicons name="star-half" size={12} color={COLORS.warning} />}
        {[...Array(emptyStars)].map((_, i) => (
          <Ionicons key={`empty-${i}`} name="star-outline" size={12} color={COLORS.textLight} />
        ))}
      </View>
    );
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

  const renderAdminFilterButton = (admin: typeof ADMINS[0]) => {
    const isSelected = selectedAdmin === admin.id;
    
    return (
      <TouchableOpacity
        style={[
          styles.adminFilterButton,
          isSelected && styles.adminFilterButtonSelected,
        ]}
        onPress={() => handleAdminFilter(isSelected ? 'all' : admin.id)}
        activeOpacity={0.7}
      >
        <Image source={{ uri: admin.avatar }} style={styles.adminFilterAvatar} />
        <Text style={[styles.adminFilterName, isSelected && styles.adminFilterNameSelected]}>
          {admin.name.split(' ')[0]}
        </Text>
        {isSelected && (
          <Ionicons name="checkmark-circle" size={16} color={COLORS.primary} />
        )}
      </TouchableOpacity>
    );
  };

  const renderHotelItem = ({ item }: { item: typeof SUPER_ADMIN_HOTELS[0] }) => {
    const statusColor = getStatusColor(item.status);
    const isActive = item.isActive;
    
    return (
      <Animated.View
        entering={FadeInDown.springify().damping(15)}
        style={[styles.hotelCard, !isActive && styles.hotelCardInactive]}
      >
        <TouchableOpacity
          style={styles.hotelCardTouchable}
          onPress={() => onHotelPress?.(item.id)}
          activeOpacity={0.9}
        >
          <View style={styles.hotelCardImageWrapper}>
            <Image source={{ uri: item.thumbnail }} style={styles.hotelCardImage} />
            <View style={[styles.hotelStatusBadge, { backgroundColor: statusColor }]}>
              <Ionicons name={getStatusIcon(item.status)} size={14} color={COLORS.white} />
              <Text style={styles.hotelStatusText}>{getStatusLabel(item.status)}</Text>
            </View>
            {!isActive && (
              <View style={styles.inactiveOverlay}>
                <Text style={styles.inactiveText}>INACTIVE</Text>
              </View>
            )}
            {item.rating && (
              <View style={styles.hotelRatingBadge}>
                <Ionicons name="star" size={12} color={COLORS.warning} />
                <Text style={styles.hotelRatingText}>{item.rating}</Text>
              </View>
            )}
          </View>

          <View style={styles.hotelCardContent}>
            <View style={styles.hotelCardHeader}>
              <Text style={styles.hotelCardName} numberOfLines={1}>
                {item.name}
              </Text>
              <View style={styles.hotelCardActions}>
                {/* Active/Deactive Button */}
                {isActive ? (
                  <TouchableOpacity
                    style={[styles.actionButton, styles.actionDeactive]}
                    onPress={() => handleHotelAction(item.id, 'deactive')}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="pause-circle" size={22} color={COLORS.warning} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.actionButton, styles.actionActive]}
                    onPress={() => handleHotelAction(item.id, 'active')}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="play-circle" size={22} color={COLORS.success} />
                  </TouchableOpacity>
                )}
                {/* Delete Button */}
                <TouchableOpacity
                  style={[styles.actionButton, styles.actionDelete]}
                  onPress={() => handleHotelAction(item.id, 'delete')}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.hotelCardLocation}>
              <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.hotelCardLocationText} numberOfLines={1}>
                {item.address}
              </Text>
            </View>

            <View style={styles.hotelAdminInfo}>
              <Image source={{ uri: item.admin.avatar }} style={styles.hotelAdminAvatar} />
              <Text style={styles.hotelAdminName}>{item.admin.name}</Text>
              <Text style={styles.hotelAdminEmail}>{item.admin.email}</Text>
            </View>

            <View style={styles.hotelCardDetails}>
              <View style={styles.hotelCardDetail}>
                <Ionicons name="bed-outline" size={14} color={COLORS.textLight} />
                <Text style={styles.hotelCardDetailText}>{item.totalRooms} Rooms</Text>
              </View>
              <View style={styles.hotelCardDetail}>
                <Ionicons name="people-outline" size={14} color={COLORS.textLight} />
                <Text style={styles.hotelCardDetailText}>{item.totalReviews} Reviews</Text>
              </View>
            </View>

            {renderStars(item.starRating)}
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderAdminCard = ({ item }: { item: typeof ADMINS[0] }) => (
    <TouchableOpacity
      style={styles.adminCard}
      onPress={() => {
        handleAdminFilter(item.id === selectedAdmin ? 'all' : item.id);
        onAdminPress?.(item.id);
      }}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.avatar }} style={styles.adminCardAvatar} />
      <Text style={styles.adminCardName}>{item.name}</Text>
      <Text style={styles.adminCardEmail}>{item.email}</Text>
      <View style={styles.adminCardStats}>
        <View style={styles.adminCardStat}>
          <Ionicons name="business-outline" size={14} color={COLORS.primary} />
          <Text style={styles.adminCardStatText}>{item.hotelCount} Hotels</Text>
        </View>
        <View style={styles.adminCardStat}>
          <View style={[styles.adminStatusDot, 
            item.status === 'active' ? styles.adminStatusActive : styles.adminStatusInactive
          ]} />
          <Text style={styles.adminCardStatText}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>
      {selectedAdmin === item.id && (
        <View style={styles.adminActiveFilter}>
          <Text style={styles.adminActiveFilterText}>Filtering</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderAdminsSection = () => (
    <View style={styles.adminsSection}>
      <View style={styles.adminsSectionHeader}>
        <Text style={styles.adminsSectionTitle}>Admins</Text>
        <TouchableOpacity
          onPress={() => handleAdminFilter('all')}
          activeOpacity={0.7}
        >
          <Text style={[styles.adminClearFilter, selectedAdmin === 'all' && styles.adminClearFilterDisabled]}>
            Clear Filter
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={admins}
        renderItem={renderAdminCard}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.adminsList}
      />
    </View>
  );

  // =============================================
  // RENDER
  // =============================================

  const counts = getFilterCounts();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Hotel Management</Text>
            <Text style={styles.headerSubtitle}>Super Admin Dashboard</Text>
          </View>
          <TouchableOpacity
            style={styles.viewToggle}
            onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={COLORS.primaryGradient}
              style={styles.viewToggleGradient}
            >
              <Ionicons
                name={viewMode === 'grid' ? 'list' : 'grid'}
                size={20}
                color={COLORS.white}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Admins Section */}
        {renderAdminsSection()}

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

        {/* Status Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderFilterButton('All', 'all', counts.all)}
            {renderFilterButton('Pending', 'pending', counts.pending)}
            {renderFilterButton('Approved', 'approved', counts.approved)}
            {renderFilterButton('Rejected', 'rejected', counts.rejected)}
          </ScrollView>
        </View>

        {/* Hotel List */}
        <FlatList
          data={filteredHotels}
          renderItem={renderHotelItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="business-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyStateTitle}>No Hotels Found</Text>
              <Text style={styles.emptyStateDescription}>
                Try adjusting your search or filters
              </Text>
            </View>
          }
        />

        {/* Action Confirmation Modal */}
        <Modal
          visible={actionModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setActionModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setActionModalVisible(false)}
          >
            <BlurView intensity={30} style={styles.modalBlur}>
              <View style={styles.actionModal}>
                <View style={styles.actionModalIcon}>
                  <Ionicons
                    name={actionType === 'active' ? 'play-circle' : actionType === 'deactive' ? 'pause-circle' : 'alert-circle'}
                    size={48}
                    color={actionType === 'active' ? COLORS.success : actionType === 'deactive' ? COLORS.warning : COLORS.error}
                  />
                </View>
                <Text style={styles.actionModalTitle}>
                  {actionType === 'active' ? 'Activate Hotel' :
                   actionType === 'deactive' ? 'Deactivate Hotel' :
                   'Delete Hotel'}
                </Text>
                <Text style={styles.actionModalDescription}>
                  {actionType === 'active' ? 'Are you sure you want to activate this hotel? It will become visible to users.' :
                   actionType === 'deactive' ? 'Are you sure you want to deactivate this hotel? It will be hidden from users.' :
                   'Are you sure you want to delete this hotel? This action cannot be undone.'}
                </Text>
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                  </View>
                ) : (
                  <View style={styles.actionModalButtons}>
                    <TouchableOpacity
                      style={[styles.actionModalButton, styles.actionModalCancel]}
                      onPress={() => setActionModalVisible(false)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.actionModalCancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.actionModalButton,
                        styles.actionModalConfirm,
                        actionType === 'active' && styles.actionModalConfirmActive,
                        actionType === 'deactive' && styles.actionModalConfirmDeactive,
                        actionType === 'delete' && styles.actionModalConfirmDelete,
                      ]}
                      onPress={confirmAction}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.actionModalConfirmText}>
                        {actionType === 'active' ? 'Activate' :
                         actionType === 'deactive' ? 'Deactivate' :
                         'Delete'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>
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

  viewToggle: {
    borderRadius: 24,
    overflow: 'hidden',
  },

  viewToggleGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // =============================================
  // ADMINS SECTION
  // =============================================

  adminsSection: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.md,
  },

  adminsSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  adminsSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  adminClearFilter: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.primary,
  },

  adminClearFilterDisabled: {
    color: COLORS.textLight,
  },

  adminsList: {
    gap: SPACING.md,
    paddingRight: SPACING['2xl'],
  },

  adminCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    alignItems: 'center',
    minWidth: 120,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
    position: 'relative',
  },

  adminCardAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    resizeMode: 'cover',
    marginBottom: SPACING.sm,
  },

  adminCardName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },

  adminCardEmail: {
    fontSize: 10,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 1,
  },

  adminCardStats: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.sm,
  },

  adminCardStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  adminCardStatText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  adminStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  adminStatusActive: {
    backgroundColor: COLORS.success,
  },

  adminStatusInactive: {
    backgroundColor: COLORS.error,
  },

  adminActiveFilter: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },

  adminActiveFilterText: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.white,
  },

  adminFilterButton: {
    alignItems: 'center',
    marginRight: SPACING.md,
  },

  adminFilterButtonSelected: {
    opacity: 1,
  },

  adminFilterAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    resizeMode: 'cover',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  adminFilterName: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  adminFilterNameSelected: {
    color: COLORS.primary,
    fontWeight: '600',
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
    marginBottom: SPACING.md,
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
  // HOTEL LIST
  // =============================================

  listContainer: {
    paddingHorizontal: SPACING['2xl'],
    paddingBottom: SPACING['4xl'],
  },

  hotelCard: {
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

  hotelCardInactive: {
    opacity: 0.7,
    borderColor: COLORS.error + '40',
  },

  hotelCardTouchable: {
    flex: 1,
  },

  hotelCardImageWrapper: {
    position: 'relative',
    width: '100%',
    height: 180,
  },

  hotelCardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  hotelStatusBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },

  hotelStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },

  inactiveOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inactiveText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 4,
  },

  hotelRatingBadge: {
    position: 'absolute',
    bottom: SPACING.md,
    left: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },

  hotelRatingText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },

  hotelCardContent: {
    padding: SPACING.md,
  },

  hotelCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },

  hotelCardName: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginRight: SPACING.sm,
  },

  hotelCardActions: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },

  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionActive: {
    backgroundColor: COLORS.success + '15',
  },

  actionDeactive: {
    backgroundColor: COLORS.warning + '15',
  },

  actionDelete: {
    backgroundColor: COLORS.error + '15',
  },

  hotelCardLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: SPACING.sm,
  },

  hotelCardLocationText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },

  hotelAdminInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.background,
    padding: SPACING.xs,
    borderRadius: 8,
  },

  hotelAdminAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    resizeMode: 'cover',
  },

  hotelAdminName: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  hotelAdminEmail: {
    fontSize: 11,
    color: COLORS.textLight,
  },

  hotelCardDetails: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.xs,
  },

  hotelCardDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  hotelCardDetailText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  starsRow: {
    flexDirection: 'row',
    gap: 2,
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
  // ACTION MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },

  actionModal: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: SPACING['2xl'],
    width: width * 0.85,
    alignItems: 'center',
  },

  actionModalIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },

  actionModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  actionModalDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING['2xl'],
    lineHeight: 22,
  },

  actionModalButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
    width: '100%',
  },

  actionModalButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionModalCancel: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  actionModalCancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  actionModalConfirm: {
    backgroundColor: COLORS.primary,
  },

  actionModalConfirmActive: {
    backgroundColor: COLORS.success,
  },

  actionModalConfirmDeactive: {
    backgroundColor: COLORS.warning,
  },

  actionModalConfirmDelete: {
    backgroundColor: COLORS.error,
  },

  actionModalConfirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },

  loadingContainer: {
    paddingVertical: SPACING.md,
  },
});

export default SuperAdminHotelList;