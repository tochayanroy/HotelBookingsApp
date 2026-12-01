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
// DUMMY DATA
// =============================================

const DUMMY_HOTELS = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    description: 'Luxury hotel in the heart of New York City with stunning skyline views.',
    contact: '+1 (555) 123-4567',
    address: '123 Broadway, New York, NY 10001',
    location: {
      latitude: 40.7128,
      longitude: -74.0060,
    },
    starRating: 5,
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Parking'],
    policies: ['Check-in: 3:00 PM', 'Check-out: 12:00 PM', 'No pets allowed'],
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    ],
    status: 'approved',
    createdAt: '2024-11-01T10:00:00Z',
    updatedAt: '2024-11-15T14:30:00Z',
    totalRooms: 120,
    rooms: [
      {
        id: 'r1',
        name: 'Deluxe King Room',
        price: 299,
        available: 5,
      },
      {
        id: 'r2',
        name: 'Executive Suite',
        price: 499,
        available: 3,
      },
    ],
    totalReviews: 1240,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Ocean View Resort',
    description: 'Beautiful beachfront resort with private access to the white sandy beach.',
    contact: '+1 (555) 987-6543',
    address: '456 Ocean Drive, Miami, FL 33139',
    location: {
      latitude: 25.7617,
      longitude: -80.1918,
    },
    starRating: 4,
    amenities: ['WiFi', 'Pool', 'Beach', 'Bar', 'Restaurant', 'Spa', 'Water Sports'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 11:00 AM', 'Pets allowed on request'],
    thumbnail: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    ],
    status: 'pending',
    createdAt: '2024-11-10T15:20:00Z',
    updatedAt: '2024-11-10T15:20:00Z',
    totalRooms: 85,
    rooms: [
      {
        id: 'r3',
        name: 'Ocean View Suite',
        price: 459,
        available: 4,
      },
      {
        id: 'r4',
        name: 'Beachfront Bungalow',
        price: 349,
        available: 6,
      },
    ],
    totalReviews: 856,
    rating: 4.9,
  },
  {
    id: '3',
    name: 'Mountain Lodge',
    description: 'Cozy mountain retreat with breathtaking views of the Swiss Alps.',
    contact: '+41 44 123 4567',
    address: '789 Alpine Way, Interlaken, Switzerland',
    location: {
      latitude: 46.6867,
      longitude: 7.8630,
    },
    starRating: 4,
    amenities: ['WiFi', 'Spa', 'Restaurant', 'Hiking', 'Skiing', 'Sauna', 'Fireplace'],
    policies: ['Check-in: 4:00 PM', 'Check-out: 10:00 AM', 'No smoking'],
    thumbnail: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    ],
    status: 'rejected',
    createdAt: '2024-10-20T09:00:00Z',
    updatedAt: '2024-10-25T16:45:00Z',
    totalRooms: 45,
    rooms: [
      {
        id: 'r5',
        name: 'Deluxe Mountain Room',
        price: 389,
        available: 2,
      },
    ],
    totalReviews: 632,
    rating: 4.7,
  },
  {
    id: '4',
    name: 'City Central Hotel',
    description: 'Modern hotel located in the bustling city center, close to major attractions.',
    contact: '+44 20 1234 5678',
    address: '101 Oxford Street, London, UK',
    location: {
      latitude: 51.5155,
      longitude: -0.1417,
    },
    starRating: 3,
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Business Center', 'Meeting Rooms'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 11:00 AM', 'No pets'],
    thumbnail: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    ],
    status: 'approved',
    createdAt: '2024-11-05T11:30:00Z',
    updatedAt: '2024-11-12T09:15:00Z',
    totalRooms: 95,
    rooms: [
      {
        id: 'r6',
        name: 'Standard Double Room',
        price: 199,
        available: 8,
      },
      {
        id: 'r7',
        name: 'Executive Room',
        price: 279,
        available: 4,
      },
    ],
    totalReviews: 423,
    rating: 4.5,
  },
  {
    id: '5',
    name: 'Beach Paradise Resort',
    description: 'Tropical paradise with overwater bungalows and crystal clear waters.',
    contact: '+66 76 123 4567',
    address: '456 Beach Road, Phuket, Thailand',
    location: {
      latitude: 7.9518,
      longitude: 98.3381,
    },
    starRating: 5,
    amenities: ['WiFi', 'Pool', 'Beach', 'Spa', 'Restaurant', 'Bar', 'Diving', 'Water Sports'],
    policies: ['Check-in: 2:00 PM', 'Check-out: 12:00 PM', 'No smoking'],
    thumbnail: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    ],
    status: 'pending',
    createdAt: '2024-11-18T08:45:00Z',
    updatedAt: '2024-11-18T08:45:00Z',
    totalRooms: 150,
    rooms: [
      {
        id: 'r8',
        name: 'Overwater Bungalow',
        price: 599,
        available: 3,
      },
      {
        id: 'r9',
        name: 'Beachfront Villa',
        price: 799,
        available: 2,
      },
    ],
    totalReviews: 789,
    rating: 4.6,
  },
  {
    id: '6',
    name: 'Historic Downtown Inn',
    description: 'Charming historic hotel in the heart of Paris with elegant French decor.',
    contact: '+33 1 2345 6789',
    address: '789 Rue de Rivoli, Paris, France',
    location: {
      latitude: 48.8566,
      longitude: 2.3522,
    },
    starRating: 4,
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Concierge', 'Room Service', 'Library'],
    policies: ['Check-in: 3:00 PM', 'Check-out: 12:00 PM', 'Pets allowed'],
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    ],
    status: 'approved',
    createdAt: '2024-10-15T14:00:00Z',
    updatedAt: '2024-11-01T10:30:00Z',
    totalRooms: 65,
    rooms: [
      {
        id: 'r10',
        name: 'Deluxe Room',
        price: 249,
        available: 5,
      },
      {
        id: 'r11',
        name: 'Suite with Balcony',
        price: 399,
        available: 2,
      },
    ],
    totalReviews: 356,
    rating: 4.4,
  },
];

// =============================================
// COMPONENT
// =============================================

interface HotelListScreenAdminProps {
  onAddHotel?: () => void;
  onEditHotel?: (hotelId: string) => void;
  onHotelPress?: (hotelId: string) => void;
  onViewRooms?: (hotelId: string) => void;
}

const HotelListScreenAdmin: React.FC<HotelListScreenAdminProps> = ({
  onAddHotel,
  onEditHotel,
  onHotelPress,
  onViewRooms,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [hotels, setHotels] = useState(DUMMY_HOTELS);
  const [filteredHotels, setFilteredHotels] = useState(DUMMY_HOTELS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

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
    const filtered = hotels.filter((hotel) => {
      const matchesSearch = hotel.name.toLowerCase().includes(text.toLowerCase()) ||
        hotel.address.toLowerCase().includes(text.toLowerCase()) ||
        hotel.description.toLowerCase().includes(text.toLowerCase());
      
      const matchesFilter = selectedFilter === 'all' || hotel.status === selectedFilter;
      
      return matchesSearch && matchesFilter;
    });
    setFilteredHotels(filtered);
  }, [hotels, selectedFilter]);

  const handleFilterChange = useCallback((filter: string) => {
    setSelectedFilter(filter);
    const filtered = hotels.filter((hotel) => {
      const matchesFilter = filter === 'all' || hotel.status === filter;
      const matchesSearch = hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.address.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
    setFilteredHotels(filtered);
  }, [hotels, searchQuery]);

  const handleDeleteHotel = useCallback((hotelId: string) => {
    setSelectedHotelId(hotelId);
    setDeleteModalVisible(true);
  }, []);

  const confirmDelete = useCallback(() => {
    if (selectedHotelId) {
      setHotels((prev) => prev.filter((hotel) => hotel.id !== selectedHotelId));
      setFilteredHotels((prev) => prev.filter((hotel) => hotel.id !== selectedHotelId));
      setDeleteModalVisible(false);
      setSelectedHotelId(null);
      Alert.alert('Success', 'Hotel deleted successfully');
    }
  }, [selectedHotelId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return COLORS.success;
      case 'pending':
        return COLORS.pending;
      case 'rejected':
        return COLORS.error;
      default:
        return COLORS.textLight;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return 'checkmark-circle';
      case 'pending':
        return 'time-outline';
      case 'rejected':
        return 'close-circle';
      default:
        return 'help-circle-outline';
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
          <Ionicons key={`full-${i}`} name="star" size={14} color={COLORS.warning} />
        ))}
        {hasHalfStar && <Ionicons name="star-half" size={14} color={COLORS.warning} />}
        {[...Array(emptyStars)].map((_, i) => (
          <Ionicons key={`empty-${i}`} name="star-outline" size={14} color={COLORS.textLight} />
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

  const renderHotelItem = ({ item }: { item: typeof DUMMY_HOTELS[0] }) => {
    const statusColor = getStatusColor(item.status);
    
    return (
      <TouchableOpacity
        style={styles.hotelCard}
        onPress={() => onHotelPress?.(item.id)}
        activeOpacity={0.9}
      >
        <View style={styles.hotelCardImageWrapper}>
          <Image source={{ uri: item.thumbnail }} style={styles.hotelCardImage} />
          <View style={[styles.hotelStatusBadge, { backgroundColor: statusColor }]}>
            <Ionicons name={getStatusIcon(item.status)} size={14} color={COLORS.white} />
            <Text style={styles.hotelStatusText}>{getStatusLabel(item.status)}</Text>
          </View>
          {item.starRating && (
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
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => onEditHotel?.(item.id)}
                activeOpacity={0.7}
              >
                <Ionicons name="create-outline" size={18} color={COLORS.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.actionDelete]}
                onPress={() => handleDeleteHotel(item.id)}
                activeOpacity={0.7}
              >
                <Ionicons name="trash-outline" size={18} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.hotelCardLocation}>
            <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.hotelCardLocationText} numberOfLines={1}>
              {item.address}
            </Text>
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

          <View style={styles.hotelCardAmenities}>
            {item.amenities.slice(0, 4).map((amenity, index) => (
              <View key={index} style={styles.amenityChip}>
                <Text style={styles.amenityChipText}>{amenity}</Text>
              </View>
            ))}
            {item.amenities.length > 4 && (
              <View style={styles.amenityChip}>
                <Text style={styles.amenityChipText}>+{item.amenities.length - 4}</Text>
              </View>
            )}
          </View>

          {item.status === 'approved' && (
            <TouchableOpacity
              style={styles.viewRoomsButton}
              onPress={() => onViewRooms?.(item.id)}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={COLORS.primaryGradient}
                style={styles.viewRoomsGradient}
              >
                <Ionicons name="eye-outline" size={16} color={COLORS.white} />
                <Text style={styles.viewRoomsText}>View Rooms</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="business-outline" size={64} color={COLORS.textLight} />
      <Text style={styles.emptyStateTitle}>No Hotels Found</Text>
      <Text style={styles.emptyStateDescription}>
        {searchQuery ? 'Try adjusting your search or filters' : 'Start by adding your first hotel'}
      </Text>
      {!searchQuery && (
        <TouchableOpacity
          style={styles.emptyStateButton}
          onPress={onAddHotel}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={COLORS.primaryGradient}
            style={styles.emptyStateGradient}
          >
            <Ionicons name="add" size={20} color={COLORS.white} />
            <Text style={styles.emptyStateButtonText}>Add Hotel</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );

  // =============================================
  // RENDER
  // =============================================

  const statusCounts = {
    all: hotels.length,
    pending: hotels.filter(h => h.status === 'pending').length,
    approved: hotels.filter(h => h.status === 'approved').length,
    rejected: hotels.filter(h => h.status === 'rejected').length,
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Hotels</Text>
          <TouchableOpacity
            style={styles.headerAddButton}
            onPress={onAddHotel}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={COLORS.primaryGradient}
              style={styles.headerAddGradient}
            >
              <Ionicons name="add" size={24} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search hotels..."
              placeholderTextColor={COLORS.placeholder}
              value={searchQuery}
              onChangeText={handleSearch}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => handleSearch('')}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {renderFilterButton('All', 'all', statusCounts.all)}
            {renderFilterButton('Pending', 'pending', statusCounts.pending)}
            {renderFilterButton('Approved', 'approved', statusCounts.approved)}
            {renderFilterButton('Rejected', 'rejected', statusCounts.rejected)}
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
          ListEmptyComponent={renderEmptyState}
          numColumns={1}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
        />

        {/* Delete Confirmation Modal */}
        <Modal
          visible={deleteModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setDeleteModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setDeleteModalVisible(false)}
          >
            <BlurView intensity={30} style={styles.modalBlur}>
              <View style={styles.deleteModal}>
                <View style={styles.deleteModalIcon}>
                  <Ionicons name="alert-circle" size={48} color={COLORS.error} />
                </View>
                <Text style={styles.deleteModalTitle}>Delete Hotel</Text>
                <Text style={styles.deleteModalDescription}>
                  Are you sure you want to delete this hotel? This action cannot be undone.
                </Text>
                <View style={styles.deleteModalButtons}>
                  <TouchableOpacity
                    style={[styles.deleteModalButton, styles.deleteModalCancel]}
                    onPress={() => setDeleteModalVisible(false)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.deleteModalCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.deleteModalButton, styles.deleteModalConfirm]}
                    onPress={confirmDelete}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.deleteModalConfirmText}>Delete</Text>
                  </TouchableOpacity>
                </View>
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

  headerAddButton: {
    borderRadius: 28,
    overflow: 'hidden',
  },

  headerAddGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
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
  },

  filtersScroll: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.sm,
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
  // HOTEL CARD
  // =============================================

  listContainer: {
    paddingHorizontal: SPACING['2xl'],
    paddingBottom: SPACING['4xl'],
    gap: SPACING.md,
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
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionDelete: {
    backgroundColor: COLORS.error + '10',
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

  hotelCardDetails: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.sm,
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

  hotelCardAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: SPACING.md,
  },

  amenityChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },

  amenityChipText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  viewRoomsButton: {
    borderRadius: 10,
    overflow: 'hidden',
  },

  viewRoomsGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    gap: SPACING.xs,
  },

  viewRoomsText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.white,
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
    paddingHorizontal: SPACING['3xl'],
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
    marginBottom: SPACING['2xl'],
  },

  emptyStateButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },

  emptyStateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },

  emptyStateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },

  // =============================================
  // DELETE MODAL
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

  deleteModal: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: SPACING['2xl'],
    width: width * 0.85,
    alignItems: 'center',
  },

  deleteModalIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.error + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },

  deleteModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  deleteModalDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING['2xl'],
    lineHeight: 22,
  },

  deleteModalButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
    width: '100%',
  },

  deleteModalButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteModalCancel: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  deleteModalCancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  deleteModalConfirm: {
    backgroundColor: COLORS.error,
  },

  deleteModalConfirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default HotelListScreenAdmin;