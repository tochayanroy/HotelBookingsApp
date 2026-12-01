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
  Share,
  Animated as RNAnimated,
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
// ENHANCED MOCK DATA
// =============================================

const HOTEL_DATA = {
  id: '1',
  name: 'Grand Plaza Hotel',
  location: 'New York, USA',
  rating: 4.8,
  totalReviews: 1240,
  description: 'Experience luxury at its finest at Grand Plaza Hotel. Located in the heart of New York City, we offer unparalleled service and breathtaking views of the city skyline.',
  longDescription: 'Grand Plaza Hotel is a beacon of luxury in the bustling heart of New York. Our 5-star property features 450 elegantly appointed rooms and suites, each designed to provide the ultimate in comfort and style. From our award-winning restaurant to our state-of-the-art fitness center, every detail has been carefully curated to ensure an unforgettable stay.',
  checkIn: '3:00 PM',
  checkOut: '12:00 PM',
  images: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
  ],
  amenities: [
    { id: 'a1', name: 'Free WiFi', icon: 'wifi' },
    { id: 'a2', name: 'Swimming Pool', icon: 'water' },
    { id: 'a3', name: 'Spa & Wellness', icon: 'flower' },
    { id: 'a4', name: 'Restaurant', icon: 'restaurant' },
    { id: 'a5', name: 'Fitness Center', icon: 'barbell' },
    { id: 'a6', name: 'Bar/Lounge', icon: 'wine' },
    { id: 'a7', name: 'Room Service', icon: 'fast-food' },
    { id: 'a8', name: 'Parking', icon: 'car' },
    { id: 'a9', name: 'Business Center', icon: 'business' },
    { id: 'a10', name: 'Conference Rooms', icon: 'megaphone' },
  ],
  rooms: [
    {
      id: 'r1',
      name: 'Deluxe King Room',
      category: 'AC',
      type: 'Luxury',
      description: 'Spacious room with king-size bed, city view, and modern amenities.',
      price: 299,
      capacity: 2,
      bedType: 'King',
      size: '45 m²',
      available: 5,
      amenities: ['Air Conditioning', 'City View', 'Mini Bar', 'Bathtub', 'Walk-in Shower', 'Smart TV'],
      images: [
        'https://images.unsplash.com/photo-1582719508461-905c673771fd',
      ],
    },
    {
      id: 'r2',
      name: 'Executive Suite',
      category: 'AC',
      type: 'Premium',
      description: 'Luxurious suite with separate living area and panoramic city views.',
      price: 499,
      capacity: 3,
      bedType: 'King + Sofa',
      size: '75 m²',
      available: 3,
      amenities: ['Air Conditioning', 'Living Room', 'City View', 'Bathtub', 'Balcony', 'Kitchenette'],
      images: [
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      ],
    },
    {
      id: 'r3',
      name: 'Standard Double Room',
      category: 'Non-AC',
      type: 'Standard',
      description: 'Comfortable room with double bed and garden view.',
      price: 199,
      capacity: 2,
      bedType: 'Queen',
      size: '35 m²',
      available: 8,
      amenities: ['Garden View', 'Work Desk', 'TV', 'Mini Bar', 'Ceiling Fan'],
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      ],
    },
    {
      id: 'r4',
      name: 'Presidential Suite',
      category: 'AC',
      type: 'Premium',
      description: 'The ultimate luxury experience with private terrace and butler service.',
      price: 999,
      capacity: 4,
      bedType: '2 Kings',
      size: '150 m²',
      available: 2,
      amenities: ['Air Conditioning', 'Terrace', 'Butler Service', 'Jacuzzi', 'Dining Room', 'Private Pool'],
      images: [
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
      ],
    },
    {
      id: 'r5',
      name: 'Economy Single Room',
      category: 'Non-AC',
      type: 'Budget',
      description: 'Compact room for solo travelers with essential amenities.',
      price: 99,
      capacity: 1,
      bedType: 'Single',
      size: '20 m²',
      available: 10,
      amenities: ['Basic Amenities', 'TV', 'Work Desk', 'Ceiling Fan'],
      images: [
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
      ],
    },
    {
      id: 'r6',
      name: 'Family Suite',
      category: 'AC',
      type: 'Standard',
      description: 'Perfect for families with two bedrooms and a shared living area.',
      price: 399,
      capacity: 5,
      bedType: 'Queen + 2 Twins',
      size: '90 m²',
      available: 4,
      amenities: ['Air Conditioning', 'Living Room', 'Kitchenette', 'Bathtub', 'Garden View'],
      images: [
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
      ],
    },
  ],
  reviews: [
    {
      id: 'rev1',
      user: 'Sarah Johnson',
      rating: 5,
      date: '2024-11-15',
      title: 'Absolutely Perfect Stay!',
      comment: 'Amazing hotel! The staff were incredibly helpful and the room was stunning. The view from our room was breathtaking. Will definitely be coming back!',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
      helpful: 42,
      verified: true,
    },
    {
      id: 'rev2',
      user: 'Michael Chen',
      rating: 4,
      date: '2024-11-10',
      title: 'Great Location and Service',
      comment: 'Great location and beautiful views. The staff was very accommodating and the facilities were top-notch. Would definitely stay again.',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
      helpful: 28,
      verified: true,
    },
    {
      id: 'rev3',
      user: 'Emma Williams',
      rating: 5,
      date: '2024-11-05',
      title: 'World-Class Experience',
      comment: 'Perfect stay! The service was exceptional and the room was spotless. The restaurant had amazing food and the spa was incredible.',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
      helpful: 35,
      verified: true,
    },
    {
      id: 'rev4',
      user: 'David Brown',
      rating: 5,
      date: '2024-10-28',
      title: 'Best Hotel in NYC',
      comment: 'This hotel exceeded all expectations. The attention to detail, the comfort of the rooms, and the professionalism of the staff made our stay unforgettable.',
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
      helpful: 51,
      verified: true,
    },
    {
      id: 'rev5',
      user: 'Lisa Garcia',
      rating: 4,
      date: '2024-10-20',
      title: 'Wonderful Experience',
      comment: 'Great hotel with fantastic amenities. The pool and spa were amazing. Only minor issue was the check-in process was a bit slow.',
      avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
      helpful: 19,
      verified: true,
    },
  ],
  policies: [
    'Check-in: 3:00 PM - Check-out: 12:00 PM',
    'Minimum check-in age: 18',
    'Pets are not allowed',
    'Smoking is not allowed in the rooms',
    'Free WiFi in all rooms and public areas',
    'Airport shuttle available (surcharge)',
    'Parking available (free)',
    'Children of all ages are welcome',
    'Extra beds available upon request',
    'Credit card required for incidentals',
  ],
  nearbyPlaces: [
    { id: 'n1', name: 'Central Park', distance: '0.5 km', type: 'Park' },
    { id: 'n2', name: 'Times Square', distance: '1.2 km', type: 'Attraction' },
    { id: 'n3', name: 'Empire State Building', distance: '2.3 km', type: 'Attraction' },
    { id: 'n4', name: 'John F. Kennedy Airport', distance: '22 km', type: 'Airport' },
    { id: 'n5', name: 'Fifth Avenue Shopping', distance: '0.8 km', type: 'Shopping' },
    { id: 'n6', name: 'Broadway Theater', distance: '1.0 km', type: 'Entertainment' },
  ],
  goodToKnow: [
    'The hotel offers a free shuttle to Central Park',
    'Rooftop bar has a dress code - smart casual',
    'Reservations recommended for dinner at the restaurant',
    'Spa treatments should be booked in advance',
    'The hotel provides complimentary bathrobes and slippers',
    'Valet parking available 24/7',
  ],
  propertyDetails: {
    built: '2015',
    floors: 25,
    rooms: 450,
    parking: 'Free',
    wifi: 'Free',
    pool: true,
    spa: true,
    gym: true,
    restaurant: true,
    bar: true,
    businessCenter: true,
  },
};

// =============================================
// COMPONENT
// =============================================

interface HotelScreenProps {
  hotelId?: string;
  onBackPress?: () => void;
  onBookPress?: (roomId: string) => void;
}

const HotelScreen: React.FC<HotelScreenProps> = ({
  hotelId = '1',
  onBackPress,
  onBookPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const hotel = HOTEL_DATA;
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(2);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('rooms');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Animation values
  const headerOpacity = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const scrollY = useRef(new RNAnimated.Value(0)).current;

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    headerOpacity.value = withTiming(1, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    contentOpacity.value = withTiming(1, {
      duration: 400,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, []);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const handleTabPress = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);

  const handleRoomPress = useCallback((roomId: string) => {
    setSelectedRoom(roomId);
    setShowRoomModal(true);
  }, []);

  const handleBookRoom = useCallback((roomId: string) => {
    onBookPress?.(roomId);
    setShowRoomModal(false);
  }, [onBookPress]);

  const handleShare = useCallback(async () => {
    try {
      await Share.share({
        message: `Check out ${hotel.name} - ${hotel.location}!\n${hotel.description}`,
        url: 'https://stayease.com/hotel/1',
      });
    } catch (error) {
      console.log(error);
    }
  }, [hotel]);

  const handleCategoryFilter = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  const handleImageScroll = useCallback((event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentImageIndex(index);
  }, []);

  const getFilteredRooms = useCallback(() => {
    if (selectedCategory === 'All') {
      return hotel.rooms;
    }
    return hotel.rooms.filter(room => room.category === selectedCategory);
  }, [selectedCategory, hotel.rooms]);

  const filteredRooms = getFilteredRooms();

  const getRoomCategories = useCallback(() => {
    const categories = ['All'];
    hotel.rooms.forEach(room => {
      if (!categories.includes(room.category)) {
        categories.push(room.category);
      }
    });
    return categories;
  }, [hotel.rooms]);

  const roomCategories = getRoomCategories();

  const displayReviews = showAllReviews ? hotel.reviews : hotel.reviews.slice(0, 3);

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const renderHeader = () => {
    const headerTranslate = scrollY.interpolate({
      inputRange: [0, 300],
      outputRange: [0, -100],
      extrapolate: 'clamp',
    });

    const headerOpacity = scrollY.interpolate({
      inputRange: [0, 100, 200],
      outputRange: [1, 0.8, 0],
      extrapolate: 'clamp',
    });

    return (
      <RNAnimated.View style={[styles.headerContainer, { transform: [{ translateY: headerTranslate }], opacity: headerOpacity }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBackPress}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.headerRightButton, styles.wishlistButton]}
          onPress={() => setIsWishlisted(!isWishlisted)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isWishlisted ? 'heart' : 'heart-outline'}
            size={22}
            color={isWishlisted ? COLORS.accent : COLORS.white}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerRightButton}
          onPress={handleShare}
          activeOpacity={0.7}
        >
          <Ionicons name="share-social-outline" size={22} color={COLORS.white} />
        </TouchableOpacity>
      </RNAnimated.View>
    );
  };

  const renderImageGallery = () => (
    <View style={styles.galleryContainer}>
      <FlatList
        data={hotel.images}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.galleryImageWrapper}
            onPress={() => {
              setSelectedImage(item);
              setShowImageModal(true);
            }}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item }} style={styles.galleryImage} />
          </TouchableOpacity>
        )}
        keyExtractor={(item, index) => `image-${index}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onScroll={handleImageScroll}
        scrollEventThrottle={16}
        snapToInterval={width}
        decelerationRate="fast"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.4)', 'transparent']}
        style={styles.galleryGradient}
      />
      <View style={styles.galleryCount}>
        <Ionicons name="images" size={14} color={COLORS.white} />
        <Text style={styles.galleryCountText}>{currentImageIndex + 1} / {hotel.images.length} Photos</Text>
      </View>
      <View style={styles.galleryDots}>
        {hotel.images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.galleryDot,
              currentImageIndex === index && styles.galleryDotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );

  const renderHotelInfo = () => (
    <View style={styles.hotelInfoContainer}>
      <View style={styles.hotelHeader}>
        <View style={styles.hotelNameContainer}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color={COLORS.warning} />
            <Text style={styles.ratingText}>{hotel.rating}</Text>
            <Text style={styles.reviewCount}>({hotel.totalReviews} reviews)</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Ionicons name="share-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.locationContainer}>
        <Ionicons name="location-outline" size={16} color={COLORS.textLight} />
        <Text style={styles.locationText}>{hotel.location}</Text>
      </View>

      <View style={styles.hotelStats}>
        <View style={styles.hotelStat}>
          <Ionicons name="time-outline" size={16} color={COLORS.primary} />
          <Text style={styles.hotelStatText}>Check-in: {hotel.checkIn}</Text>
        </View>
        <View style={styles.hotelStatDivider} />
        <View style={styles.hotelStat}>
          <Ionicons name="time-outline" size={16} color={COLORS.primary} />
          <Text style={styles.hotelStatText}>Check-out: {hotel.checkOut}</Text>
        </View>
      </View>

      <Text style={styles.descriptionText}>{hotel.description}</Text>
      <Text style={styles.longDescriptionText}>{hotel.longDescription}</Text>

      <View style={styles.amenitiesContainer}>
        <Text style={styles.sectionSubtitle}>Amenities</Text>
        <View style={styles.amenitiesGrid}>
          {hotel.amenities.map((amenity) => (
            <View key={amenity.id} style={styles.amenityItem}>
              <View style={styles.amenityIconWrapper}>
                <Ionicons name={amenity.icon as any} size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.amenityItemText}>{amenity.name}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderRoomCard = (room: any) => (
    <TouchableOpacity
      key={room.id}
      style={styles.roomCard}
      onPress={() => handleRoomPress(room.id)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: room.images[0] }} style={styles.roomCardImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)']}
        style={styles.roomCardGradient}
      />
      <View style={styles.roomCardContent}>
        <View style={styles.roomCardHeader}>
          <View>
            <Text style={styles.roomCardName}>{room.name}</Text>
            <View style={styles.roomCardTags}>
              <View style={[styles.roomTag, room.category === 'AC' ? styles.acTag : styles.nonAcTag]}>
                <Text style={styles.roomTagText}>{room.category}</Text>
              </View>
              <View style={[styles.roomTag, styles.typeTag]}>
                <Text style={styles.roomTagText}>{room.type}</Text>
              </View>
            </View>
          </View>
          <View style={styles.roomCardAvailability}>
            <Text style={styles.roomCardAvailable}>{room.available} left</Text>
          </View>
        </View>

        <View style={styles.roomCardDetails}>
          <View style={styles.roomCardDetail}>
            <Ionicons name="people-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.roomCardDetailText}>{room.capacity} guests</Text>
          </View>
          <View style={styles.roomCardDetail}>
            <Ionicons name="bed-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.roomCardDetailText}>{room.bedType}</Text>
          </View>
          <View style={styles.roomCardDetail}>
            <Ionicons name="resize-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.roomCardDetailText}>{room.size}</Text>
          </View>
        </View>

        <View style={styles.roomCardAmenities}>
          {room.amenities.slice(0, 3).map((amenity: string, index: number) => (
            <View key={index} style={styles.roomCardAmenityChip}>
              <Text style={styles.roomCardAmenityText}>{amenity}</Text>
            </View>
          ))}
          {room.amenities.length > 3 && (
            <Text style={styles.roomCardAmenityMore}>+{room.amenities.length - 3}</Text>
          )}
        </View>

        <View style={styles.roomCardBottom}>
          <View>
            <Text style={styles.roomCardPrice}>${room.price}</Text>
            <Text style={styles.roomCardPerNight}>/ night</Text>
          </View>
          <TouchableOpacity
            style={styles.roomCardBookButton}
            onPress={() => handleRoomPress(room.id)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={COLORS.primaryGradient}
              style={styles.roomCardBookGradient}
            >
              <Text style={styles.roomCardBookText}>Select Room</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderRoomsSection = () => (
    <View style={styles.roomsSection}>
      <View style={styles.roomsHeader}>
        <Text style={styles.sectionTitle}>Available Rooms</Text>
        <Text style={styles.roomCount}>{filteredRooms.length} rooms</Text>
      </View>

      {/* Category Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryFilters}
        contentContainerStyle={styles.categoryFiltersContent}
      >
        {roomCategories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryFilter,
              selectedCategory === category && styles.categoryFilterActive,
            ]}
            onPress={() => handleCategoryFilter(category)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.categoryFilterText,
                selectedCategory === category && styles.categoryFilterTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Room List */}
      {filteredRooms.length > 0 ? (
        filteredRooms.map((room) => renderRoomCard(room))
      ) : (
        <View style={styles.emptyRooms}>
          <Ionicons name="alert-circle-outline" size={48} color={COLORS.textLight} />
          <Text style={styles.emptyRoomsText}>No rooms available in this category</Text>
        </View>
      )}
    </View>
  );

  const renderReviewsSection = () => (
    <View style={styles.reviewsSection}>
      <View style={styles.reviewsHeader}>
        <Text style={styles.sectionTitle}>Guest Reviews</Text>
        <View style={styles.reviewsSummary}>
          <Ionicons name="star" size={18} color={COLORS.warning} />
          <Text style={styles.reviewsAverage}>{hotel.rating}</Text>
          <Text style={styles.reviewsCount}>({hotel.totalReviews})</Text>
        </View>
      </View>

      {displayReviews.map((review) => (
        <View key={review.id} style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewUser}>
              <Image source={{ uri: review.avatar }} style={styles.reviewAvatar} />
              <View>
                <Text style={styles.reviewUserName}>{review.user}</Text>
                <Text style={styles.reviewDate}>{review.date}</Text>
              </View>
            </View>
            <View style={styles.reviewRating}>
              <Ionicons name="star" size={14} color={COLORS.warning} />
              <Text style={styles.reviewRatingText}>{review.rating}</Text>
            </View>
          </View>
          {review.title && (
            <Text style={styles.reviewTitle}>{review.title}</Text>
          )}
          <Text style={styles.reviewComment}>{review.comment}</Text>
          <View style={styles.reviewFooter}>
            <View style={styles.reviewHelpful}>
              <Ionicons name="thumbs-up-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.reviewHelpfulText}>{review.helpful} helpful</Text>
            </View>
            {review.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
                <Text style={styles.verifiedText}>Verified Stay</Text>
              </View>
            )}
          </View>
        </View>
      ))}

      {hotel.reviews.length > 3 && (
        <TouchableOpacity
          style={styles.viewAllReviews}
          onPress={() => setShowAllReviews(!showAllReviews)}
          activeOpacity={0.7}
        >
          <Text style={styles.viewAllReviewsText}>
            {showAllReviews ? 'Show Less' : `View All ${hotel.reviews.length} Reviews`}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderInfoSection = () => (
    <View style={styles.infoSection}>
      {/* Property Details */}
      <View style={styles.infoSubSection}>
        <Text style={styles.sectionTitle}>Property Details</Text>
        <View style={styles.propertyDetailsGrid}>
          <View style={styles.propertyDetailItem}>
            <Ionicons name="calendar-outline" size={18} color={COLORS.primary} />
            <Text style={styles.propertyDetailLabel}>Built</Text>
            <Text style={styles.propertyDetailValue}>{hotel.propertyDetails.built}</Text>
          </View>
          <View style={styles.propertyDetailItem}>
            <Ionicons name="business-outline" size={18} color={COLORS.primary} />
            <Text style={styles.propertyDetailLabel}>Floors</Text>
            <Text style={styles.propertyDetailValue}>{hotel.propertyDetails.floors}</Text>
          </View>
          <View style={styles.propertyDetailItem}>
            <Ionicons name="bed-outline" size={18} color={COLORS.primary} />
            <Text style={styles.propertyDetailLabel}>Rooms</Text>
            <Text style={styles.propertyDetailValue}>{hotel.propertyDetails.rooms}</Text>
          </View>
          <View style={styles.propertyDetailItem}>
            <Ionicons name="wifi-outline" size={18} color={COLORS.primary} />
            <Text style={styles.propertyDetailLabel}>WiFi</Text>
            <Text style={styles.propertyDetailValue}>{hotel.propertyDetails.wifi}</Text>
          </View>
        </View>
      </View>

      {/* Nearby Places */}
      <View style={styles.infoSubSection}>
        <Text style={styles.sectionTitle}>Nearby Places</Text>
        {hotel.nearbyPlaces.map((place) => (
          <View key={place.id} style={styles.nearbyItem}>
            <View style={styles.nearbyIconWrapper}>
              <Ionicons
                name={
                  place.type === 'Park' ? 'leaf-outline' :
                  place.type === 'Attraction' ? 'compass-outline' :
                  place.type === 'Airport' ? 'airplane-outline' :
                  place.type === 'Shopping' ? 'bag-outline' :
                  'musical-notes-outline'
                }
                size={18}
                color={COLORS.primary}
              />
            </View>
            <View style={styles.nearbyContent}>
              <Text style={styles.nearbyName}>{place.name}</Text>
              <Text style={styles.nearbyType}>{place.type}</Text>
            </View>
            <Text style={styles.nearbyDistance}>{place.distance}</Text>
          </View>
        ))}
      </View>

      {/* Hotel Policies */}
      <View style={styles.infoSubSection}>
        <Text style={styles.sectionTitle}>Hotel Policies</Text>
        {hotel.policies.map((policy, index) => (
          <View key={index} style={styles.policyItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
            <Text style={styles.policyText}>{policy}</Text>
          </View>
        ))}
      </View>

      {/* Good to Know */}
      <View style={styles.infoSubSection}>
        <Text style={styles.sectionTitle}>Good to Know</Text>
        {hotel.goodToKnow.map((tip, index) => (
          <View key={index} style={styles.tipItem}>
            <Ionicons name="information-circle" size={16} color={COLORS.primary} />
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  // =============================================
  // RENDER
  // =============================================

  const tabs = [
    { id: 'rooms', label: 'Rooms' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'info', label: 'Info' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <View style={styles.container}>
        {/* Image Gallery - Now part of scroll view */}
        <RNAnimated.ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          onScroll={RNAnimated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useDriver: true }
          )}
          scrollEventThrottle={16}
        >
          {/* Image Gallery at top */}
          {renderImageGallery()}

          <View style={styles.contentContainer}>
            {/* Hotel Info */}
            {renderHotelInfo()}

            {/* Tabs */}
            <View style={styles.tabsContainer}>
              {tabs.map((tab) => (
                <TouchableOpacity
                  key={tab.id}
                  style={[styles.tab, activeTab === tab.id && styles.tabActive]}
                  onPress={() => handleTabPress(tab.id)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                    {tab.label}
                  </Text>
                  {activeTab === tab.id && <View style={styles.tabIndicator} />}
                </TouchableOpacity>
              ))}
            </View>

            {/* Tab Content */}
            {activeTab === 'rooms' && renderRoomsSection()}
            {activeTab === 'reviews' && renderReviewsSection()}
            {activeTab === 'info' && renderInfoSection()}

            <View style={styles.bottomSpacing} />
          </View>
        </RNAnimated.ScrollView>

        {/* Floating Header */}
        {renderHeader()}

        {/* =============================================
            ROOM DETAIL MODAL
            ============================================= */}
        <Modal
          visible={showRoomModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowRoomModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.roomModal}>
              <View style={styles.roomModalHeader}>
                <Text style={styles.roomModalTitle}>Book Room</Text>
                <TouchableOpacity
                  onPress={() => setShowRoomModal(false)}
                  style={styles.roomModalClose}
                >
                  <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>
                {selectedRoom && (
                  <View>
                    {(() => {
                      const room = hotel.rooms.find(r => r.id === selectedRoom);
                      if (!room) return null;
                      return (
                        <>
                          <Image source={{ uri: room.images[0] }} style={styles.roomModalImage} />
                          <View style={styles.roomModalContent}>
                            <View style={styles.roomModalHeaderContent}>
                              <View>
                                <Text style={styles.roomModalName}>{room.name}</Text>
                                <View style={styles.roomModalTags}>
                                  <View style={[styles.roomTag, room.category === 'AC' ? styles.acTag : styles.nonAcTag]}>
                                    <Text style={styles.roomTagText}>{room.category}</Text>
                                  </View>
                                  <View style={[styles.roomTag, styles.typeTag]}>
                                    <Text style={styles.roomTagText}>{room.type}</Text>
                                  </View>
                                </View>
                              </View>
                              <Text style={styles.roomModalPrice}>${room.price}</Text>
                            </View>

                            <Text style={styles.roomModalDescription}>{room.description}</Text>

                            <View style={styles.roomModalDetails}>
                              <View style={styles.roomModalDetail}>
                                <Ionicons name="people-outline" size={18} color={COLORS.primary} />
                                <Text style={styles.roomModalDetailText}>{room.capacity} guests</Text>
                              </View>
                              <View style={styles.roomModalDetail}>
                                <Ionicons name="bed-outline" size={18} color={COLORS.primary} />
                                <Text style={styles.roomModalDetailText}>{room.bedType}</Text>
                              </View>
                              <View style={styles.roomModalDetail}>
                                <Ionicons name="resize-outline" size={18} color={COLORS.primary} />
                                <Text style={styles.roomModalDetailText}>{room.size}</Text>
                              </View>
                              <View style={styles.roomModalDetail}>
                                <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                                <Text style={styles.roomModalDetailText}>{room.available} left</Text>
                              </View>
                            </View>

                            {/* Date Selection */}
                            <TouchableOpacity
                              style={styles.roomModalDatePicker}
                              onPress={() => setShowCalendar(true)}
                              activeOpacity={0.8}
                            >
                              <View style={styles.roomModalDateItem}>
                                <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
                                <View>
                                  <Text style={styles.roomModalDateLabel}>Check-in</Text>
                                  <Text style={styles.roomModalDateValue}>
                                    {checkInDate || 'Select Date'}
                                  </Text>
                                </View>
                              </View>
                              <View style={styles.roomModalDateDivider} />
                              <View style={styles.roomModalDateItem}>
                                <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
                                <View>
                                  <Text style={styles.roomModalDateLabel}>Check-out</Text>
                                  <Text style={styles.roomModalDateValue}>
                                    {checkOutDate || 'Select Date'}
                                  </Text>
                                </View>
                              </View>
                            </TouchableOpacity>

                            {/* Guest Selection */}
                            <View style={styles.roomModalGuests}>
                              <Text style={styles.roomModalSectionTitle}>Guests</Text>
                              <View style={styles.roomModalGuestControls}>
                                <TouchableOpacity
                                  style={styles.roomModalGuestButton}
                                  onPress={() => setNumberOfGuests(Math.max(1, numberOfGuests - 1))}
                                >
                                  <Ionicons name="remove" size={20} color={COLORS.primary} />
                                </TouchableOpacity>
                                <Text style={styles.roomModalGuestCount}>{numberOfGuests}</Text>
                                <TouchableOpacity
                                  style={styles.roomModalGuestButton}
                                  onPress={() => setNumberOfGuests(Math.min(10, numberOfGuests + 1))}
                                >
                                  <Ionicons name="add" size={20} color={COLORS.primary} />
                                </TouchableOpacity>
                              </View>
                            </View>

                            {/* Room Amenities */}
                            <Text style={styles.roomModalSectionTitle}>Room Amenities</Text>
                            <View style={styles.roomModalAmenities}>
                              {room.amenities.map((amenity, index) => (
                                <View key={index} style={styles.roomModalAmenityChip}>
                                  <Ionicons name="checkmark" size={14} color={COLORS.success} />
                                  <Text style={styles.roomModalAmenityText}>{amenity}</Text>
                                </View>
                              ))}
                            </View>

                            {/* Book Button */}
                            <TouchableOpacity
                              style={styles.roomModalBookButton}
                              onPress={() => handleBookRoom(room.id)}
                              activeOpacity={0.8}
                            >
                              <LinearGradient
                                colors={COLORS.primaryGradient}
                                style={styles.roomModalBookGradient}
                              >
                                <Text style={styles.roomModalBookText}>Book Now - ${room.price}</Text>
                              </LinearGradient>
                            </TouchableOpacity>
                          </View>
                        </>
                      );
                    })()}
                  </View>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* =============================================
            CALENDAR MODAL
            ============================================= */}
        <Modal
          visible={showCalendar}
          transparent
          animationType="slide"
          onRequestClose={() => setShowCalendar(false)}
        >
          <TouchableOpacity
            style={styles.calendarOverlay}
            activeOpacity={1}
            onPress={() => setShowCalendar(false)}
          >
            <BlurView intensity={20} style={styles.calendarBlur}>
              <View style={styles.calendarModal}>
                <View style={styles.calendarHeader}>
                  <Text style={styles.calendarTitle}>Select Dates</Text>
                  <TouchableOpacity
                    onPress={() => setShowCalendar(false)}
                    style={styles.calendarClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>
                <Calendar
                  onDayPress={(day: any) => {
                    if (!checkInDate) {
                      setCheckInDate(day.dateString);
                    } else if (!checkOutDate && day.dateString > checkInDate) {
                      setCheckOutDate(day.dateString);
                      setShowCalendar(false);
                    } else {
                      setCheckInDate(day.dateString);
                      setCheckOutDate('');
                    }
                  }}
                  markedDates={{
                    [checkInDate]: {
                      selected: true,
                      startingDay: true,
                      color: COLORS.primary,
                      textColor: COLORS.white,
                    },
                    [checkOutDate]: {
                      selected: true,
                      endingDay: true,
                      color: COLORS.primary,
                      textColor: COLORS.white,
                    },
                  }}
                  markingType="period"
                  theme={{
                    backgroundColor: COLORS.white,
                    calendarBackground: COLORS.white,
                    textSectionTitleColor: COLORS.textPrimary,
                    selectedDayBackgroundColor: COLORS.primary,
                    selectedDayTextColor: COLORS.white,
                    todayTextColor: COLORS.primary,
                    dayTextColor: COLORS.textPrimary,
                    textDisabledColor: COLORS.textLight,
                    dotColor: COLORS.primary,
                    selectedDotColor: COLORS.white,
                    arrowColor: COLORS.primary,
                    monthTextColor: COLORS.textPrimary,
                    textDayFontWeight: '500',
                    textMonthFontWeight: '700',
                  }}
                />
                <TouchableOpacity
                  style={styles.calendarConfirm}
                  onPress={() => setShowCalendar(false)}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={COLORS.primaryGradient}
                    style={styles.calendarConfirmGradient}
                  >
                    <Text style={styles.calendarConfirmText}>Confirm Dates</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>

        {/* =============================================
            IMAGE MODAL
            ============================================= */}
        <Modal
          visible={showImageModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowImageModal(false)}
        >
          <TouchableOpacity
            style={styles.imageModalOverlay}
            activeOpacity={1}
            onPress={() => setShowImageModal(false)}
          >
            <BlurView intensity={50} style={styles.imageModalBlur}>
              {selectedImage && (
                <View style={styles.imageModalContainer}>
                  <TouchableOpacity
                    style={styles.imageModalClose}
                    onPress={() => setShowImageModal(false)}
                  >
                    <Ionicons name="close" size={28} color={COLORS.white} />
                  </TouchableOpacity>
                  <Image source={{ uri: selectedImage }} style={styles.imageModalImage} />
                </View>
              )}
            </BlurView>
          </TouchableOpacity>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

// =============================================
// CALENDAR COMPONENT
// =============================================

const Calendar = ({ onDayPress, markedDates, markingType, theme }: any) => {
  const [selectedDate, setSelectedDate] = useState('');
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const renderCalendar = () => {
    const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);
    const daysArray = [];
    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
      daysArray.push(<View key={`empty-${i}`} style={styles.calendarDayEmpty} />);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
      const dateString = date.toISOString().split('T')[0];
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = markedDates[dateString]?.selected;

      daysArray.push(
        <TouchableOpacity
          key={i}
          style={[
            styles.calendarDay,
            isSelected && styles.calendarDaySelected,
            isToday && styles.calendarDayToday,
          ]}
          onPress={() => {
            setSelectedDate(dateString);
            onDayPress({ dateString });
          }}
        >
          <Text
            style={[
              styles.calendarDayText,
              isSelected && styles.calendarDayTextSelected,
              isToday && styles.calendarDayTextToday,
            ]}
          >
            {i}
          </Text>
        </TouchableOpacity>
      );
    }

    return daysArray;
  };

  const changeMonth = (increment: number) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + increment);
    setCurrentMonth(newMonth);
  };

  return (
    <View style={styles.calendarContainer}>
      <View style={styles.calendarMonthHeader}>
        <TouchableOpacity onPress={() => changeMonth(-1)}>
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.calendarMonthText}>
          {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </Text>
        <TouchableOpacity onPress={() => changeMonth(1)}>
          <Ionicons name="chevron-forward" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>
      <View style={styles.calendarWeekDays}>
        {days.map((day) => (
          <Text key={day} style={styles.calendarWeekDayText}>
            {day}
          </Text>
        ))}
      </View>
      <View style={styles.calendarDaysGrid}>{renderCalendar()}</View>
    </View>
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

  headerContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING['2xl'],
    zIndex: 10,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerRightButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  wishlistButton: {
    marginRight: SPACING.sm,
  },

  // =============================================
  // GALLERY
  // =============================================

  galleryContainer: {
    height: 420,
    position: 'relative',
  },

  galleryImageWrapper: {
    width,
    height: 420,
  },

  galleryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  galleryGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },

  galleryCount: {
    position: 'absolute',
    bottom: 50,
    right: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    gap: 6,
  },

  galleryCountText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: '500',
  },

  galleryDots: {
    position: 'absolute',
    bottom: SPACING.lg,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },

  galleryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },

  galleryDotActive: {
    backgroundColor: COLORS.white,
    width: 18,
  },

  // =============================================
  // CONTENT
  // =============================================

  scrollView: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  contentContainer: {
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: COLORS.white,
    paddingBottom: SPACING['2xl'],
  },

  // =============================================
  // HOTEL INFO
  // =============================================

  hotelInfoContainer: {
    padding: SPACING['2xl'],
    paddingTop: SPACING['2xl'],
  },

  hotelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },

  hotelNameContainer: {
    flex: 1,
    marginRight: SPACING.md,
  },

  hotelName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  reviewCount: {
    fontSize: 13,
    color: COLORS.textLight,
  },

  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: SPACING.md,
  },

  locationText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  hotelStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.sm,
    borderRadius: 12,
    marginBottom: SPACING.md,
  },

  hotelStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    justifyContent: 'center',
  },

  hotelStatDivider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.border,
  },

  hotelStatText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  descriptionText: {
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },

  longDescriptionText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },

  sectionSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  amenitiesContainer: {
    marginBottom: SPACING.md,
  },

  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },

  amenityItem: {
    alignItems: 'center',
    width: (width - SPACING['4xl'] * 2 - SPACING.md * 3) / 4,
  },

  amenityIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },

  amenityItemText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },

  // =============================================
  // TABS
  // =============================================

  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING['2xl'],
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    position: 'relative',
  },

  tabActive: {
    position: 'relative',
  },

  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  tabTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },

  tabIndicator: {
    position: 'absolute',
    bottom: -SPACING.md,
    left: '20%',
    right: '20%',
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },

  // =============================================
  // ROOMS SECTION
  // =============================================

  roomsSection: {
    padding: SPACING['2xl'],
  },

  roomsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  roomCount: {
    fontSize: 14,
    color: COLORS.textLight,
  },

  categoryFilters: {
    marginBottom: SPACING.lg,
  },

  categoryFiltersContent: {
    gap: SPACING.sm,
  },

  categoryFilter: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryFilterActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryFilterText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  categoryFilterTextActive: {
    color: COLORS.white,
  },

  // =============================================
  // ROOM CARD
  // =============================================

  roomCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },

  roomCardImage: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },

  roomCardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
  },

  roomCardContent: {
    padding: SPACING.md,
  },

  roomCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },

  roomCardName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  roomCardTags: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginTop: 4,
  },

  roomTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },

  acTag: {
    backgroundColor: COLORS.primary + '15',
  },

  nonAcTag: {
    backgroundColor: COLORS.warning + '15',
  },

  typeTag: {
    backgroundColor: COLORS.info + '15',
  },

  roomTagText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  roomCardAvailability: {
    backgroundColor: COLORS.success + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },

  roomCardAvailable: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.success,
  },

  roomCardDetails: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.sm,
  },

  roomCardDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  roomCardDetailText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  roomCardAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: SPACING.md,
  },

  roomCardAmenityChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: 4,
  },

  roomCardAmenityText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  roomCardAmenityMore: {
    fontSize: 10,
    color: COLORS.textLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },

  roomCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  roomCardPrice: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
  },

  roomCardPerNight: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  roomCardBookButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },

  roomCardBookGradient: {
    paddingHorizontal: SPACING['2xl'],
    paddingVertical: SPACING.sm,
  },

  roomCardBookText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
  },

  // =============================================
  // REVIEWS
  // =============================================

  reviewsSection: {
    padding: SPACING['2xl'],
  },

  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  reviewsSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  reviewsAverage: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  reviewsCount: {
    fontSize: 14,
    color: COLORS.textLight,
  },

  reviewCard: {
    backgroundColor: COLORS.background,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },

  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },

  reviewUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    resizeMode: 'cover',
  },

  reviewUserName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  reviewDate: {
    fontSize: 11,
    color: COLORS.textLight,
  },

  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },

  reviewRatingText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  reviewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },

  reviewComment: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },

  reviewFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  reviewHelpful: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  reviewHelpfulText: {
    fontSize: 12,
    color: COLORS.textLight,
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  verifiedText: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: '500',
  },

  viewAllReviews: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },

  viewAllReviewsText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // =============================================
  // INFO SECTION
  // =============================================

  infoSection: {
    padding: SPACING['2xl'],
  },

  infoSubSection: {
    marginBottom: SPACING['2xl'],
  },

  propertyDetailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },

  propertyDetailItem: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: 12,
    minWidth: (width - SPACING['4xl'] * 2 - SPACING.md * 2) / 3,
  },

  propertyDetailLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 4,
  },

  propertyDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  nearbyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },

  nearbyIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },

  nearbyContent: {
    flex: 1,
  },

  nearbyName: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  nearbyType: {
    fontSize: 12,
    color: COLORS.textLight,
  },

  nearbyDistance: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.primary,
  },

  policyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  policyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    flex: 1,
  },

  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  tipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    flex: 1,
  },

  // =============================================
  // MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },

  roomModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: height * 0.92,
  },

  roomModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING['2xl'],
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  roomModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  roomModalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  roomModalImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },

  roomModalContent: {
    padding: SPACING['2xl'],
  },

  roomModalHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },

  roomModalName: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  roomModalTags: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginTop: 4,
  },

  roomModalPrice: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.primary,
  },

  roomModalDescription: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },

  roomModalDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },

  roomModalDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
  },

  roomModalDetailText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  roomModalDatePicker: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  roomModalDateItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  roomModalDateDivider: {
    width: 1,
    height: 36,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
  },

  roomModalDateLabel: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  roomModalDateValue: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  roomModalGuests: {
    marginBottom: SPACING.lg,
  },

  roomModalSectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  roomModalGuestControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },

  roomModalGuestButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  roomModalGuestCount: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    minWidth: 30,
    textAlign: 'center',
  },

  roomModalAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },

  roomModalAmenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
  },

  roomModalAmenityText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  roomModalBookButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },

  roomModalBookGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  roomModalBookText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // CALENDAR MODAL
  // =============================================

  calendarOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  calendarBlur: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  calendarModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
  },

  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  calendarTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  calendarClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  calendarConfirm: {
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: SPACING.lg,
  },

  calendarConfirmGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  calendarConfirmText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // IMAGE MODAL
  // =============================================

  imageModalOverlay: {
    flex: 1,
  },

  imageModalBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageModalContainer: {
    width: width * 0.95,
    height: height * 0.7,
    borderRadius: 16,
    overflow: 'hidden',
  },

  imageModalImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },

  imageModalClose: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },

  // =============================================
  // EMPTY STATE
  // =============================================

  emptyRooms: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING['4xl'],
  },

  emptyRoomsText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },

  // =============================================
  // CALENDAR STYLES
  // =============================================

  calendarContainer: {
    padding: SPACING.md,
  },

  calendarMonthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  calendarMonthText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  calendarWeekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.sm,
  },

  calendarWeekDayText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textLight,
    width: 36,
    textAlign: 'center',
  },

  calendarDaysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },

  calendarDay: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 2,
  },

  calendarDayEmpty: {
    width: 36,
    height: 36,
    margin: 2,
  },

  calendarDaySelected: {
    backgroundColor: COLORS.primary,
  },

  calendarDayToday: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  calendarDayText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },

  calendarDayTextSelected: {
    color: COLORS.white,
    fontWeight: '600',
  },

  calendarDayTextToday: {
    fontWeight: '600',
  },

  // =============================================
  // MISC
  // =============================================

  bottomSpacing: {
    height: 20,
  },
});

export default HotelScreen;