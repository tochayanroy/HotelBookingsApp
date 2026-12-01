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

const ROOM_DATA = {
  id: 'r1',
  name: 'Deluxe King Room',
  category: 'AC',
  type: 'Luxury',
  hotelName: 'Grand Plaza Hotel',
  hotelLocation: 'New York, USA',
  rating: 4.8,
  totalReviews: 1240,
  description: 'Experience ultimate comfort in our Deluxe King Room. This spacious room features a luxurious king-size bed, modern amenities, and breathtaking city views. Perfect for business travelers and couples seeking a premium stay.',
  longDescription: 'The Deluxe King Room at Grand Plaza Hotel offers an unparalleled experience of luxury and comfort. Spanning 45 square meters, this elegantly appointed room features floor-to-ceiling windows that flood the space with natural light and offer panoramic views of the New York City skyline. The room is thoughtfully designed with a contemporary aesthetic, combining comfort with functionality. Guests can enjoy the plush king-size bed with premium linens, a spacious work desk, and a modern bathroom with a walk-in shower and separate bathtub. The room also includes a mini-bar, smart TV, and high-speed WiFi, ensuring a comfortable and connected stay.',
  price: 299,
  originalPrice: 399,
  discount: 25,
  capacity: 2,
  bedType: 'King',
  size: '45 m²',
  available: 5,
  totalRooms: 12,
  floor: '15th Floor',
  view: 'City View',
  images: [
    'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945',
  ],
  amenities: [
    { id: 'a1', name: 'Air Conditioning', icon: 'snow', category: 'Comfort' },
    { id: 'a2', name: 'City View', icon: 'business', category: 'View' },
    { id: 'a3', name: 'Mini Bar', icon: 'wine', category: 'Convenience' },
    { id: 'a4', name: 'Bathtub', icon: 'water', category: 'Bathroom' },
    { id: 'a5', name: 'Walk-in Shower', icon: 'shower', category: 'Bathroom' },
    { id: 'a6', name: 'Smart TV', icon: 'tv', category: 'Entertainment' },
    { id: 'a7', name: 'High-Speed WiFi', icon: 'wifi', category: 'Technology' },
    { id: 'a8', name: 'Work Desk', icon: 'desk', category: 'Workspace' },
    { id: 'a9', name: 'Premium Bedding', icon: 'bed', category: 'Comfort' },
    { id: 'a10', name: 'Room Service', icon: 'fast-food', category: 'Service' },
    { id: 'a11', name: 'Coffee Machine', icon: 'cafe', category: 'Convenience' },
    { id: 'a12', name: 'Safe Deposit Box', icon: 'lock-closed', category: 'Safety' },
    { id: 'a13', name: 'Soundproofing', icon: 'volume-mute', category: 'Comfort' },
    { id: 'a14', name: 'Blackout Curtains', icon: 'moon', category: 'Comfort' },
    { id: 'a15', name: 'Complimentary Water', icon: 'water-outline', category: 'Convenience' },
  ],
  availability: [
    { date: '2024-11-20', available: true, price: 299 },
    { date: '2024-11-21', available: true, price: 299 },
    { date: '2024-11-22', available: false, price: 0 },
    { date: '2024-11-23', available: true, price: 329 },
    { date: '2024-11-24', available: true, price: 329 },
    { date: '2024-11-25', available: true, price: 299 },
    { date: '2024-11-26', available: false, price: 0 },
    { date: '2024-11-27', available: true, price: 299 },
    { date: '2024-11-28', available: true, price: 299 },
    { date: '2024-11-29', available: true, price: 349 },
    { date: '2024-11-30', available: true, price: 349 },
  ],
  reviews: [
    {
      id: 'rev1',
      user: 'Sarah Johnson',
      rating: 5,
      date: '2024-11-15',
      title: 'Absolutely Perfect!',
      comment: 'The Deluxe King Room exceeded all expectations. The view was breathtaking, the bed was incredibly comfortable, and the service was impeccable. Would definitely stay again!',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
      helpful: 42,
      verified: true,
    },
    {
      id: 'rev2',
      user: 'Michael Chen',
      rating: 4,
      date: '2024-11-10',
      title: 'Great Room, Amazing Location',
      comment: 'Spacious room with stunning city views. The amenities were top-notch and the staff was very helpful. Only minor issue was the air conditioning was a bit loud.',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
      helpful: 28,
      verified: true,
    },
    {
      id: 'rev3',
      user: 'Emily Williams',
      rating: 5,
      date: '2024-11-05',
      title: 'Best Hotel Room Ever!',
      comment: 'The Deluxe King Room is worth every penny. The bathroom was luxurious, the bed was dreamy, and the view of the city skyline at night was magical.',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
      helpful: 35,
      verified: true,
    },
    {
      id: 'rev4',
      user: 'David Brown',
      rating: 5,
      date: '2024-10-28',
      title: 'Excellent Business Stay',
      comment: 'Perfect for business travelers. The work desk was spacious, the WiFi was fast, and the room was quiet. The city view made working a pleasure.',
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
      helpful: 19,
      verified: true,
    },
    {
      id: 'rev5',
      user: 'Lisa Garcia',
      rating: 4,
      date: '2024-10-20',
      title: 'Beautiful Room with Great Amenities',
      comment: 'The room was beautifully decorated and had everything we needed. The bathroom was particularly impressive with the bathtub and walk-in shower.',
      avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
      helpful: 23,
      verified: true,
    },
  ],
  policies: [
    'Check-in: 3:00 PM - Check-out: 12:00 PM',
    'Minimum check-in age: 18',
    'Pets are not allowed',
    'Smoking is not allowed in the room',
    'Extra bed available upon request (surcharge)',
    'Cancellation policy: Free cancellation up to 24 hours before check-in',
    'Payment: Credit card required at check-in',
  ],
  similarRooms: [
    {
      id: 'sr1',
      name: 'Executive Suite',
      price: 499,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      rating: 4.9,
    },
    {
      id: 'sr2',
      name: 'Presidential Suite',
      price: 999,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
      rating: 5.0,
    },
    {
      id: 'sr3',
      name: 'Garden View Room',
      price: 199,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      rating: 4.5,
    },
  ],
  houseRules: [
    'Quiet hours: 10:00 PM - 7:00 AM',
    'No smoking inside the room',
    'No parties or events',
    'Please respect the property',
    'Check-out by 12:00 PM',
  ],
};

// =============================================
// COMPONENT
// =============================================

interface RoomScreenProps {
  roomId?: string;
  onBackPress?: () => void;
  onBookPress?: (roomId: string, checkIn: string, checkOut: string, guests: number) => void;
  onHotelPress?: () => void;
}

const RoomScreen: React.FC<RoomScreenProps> = ({
  roomId = 'r1',
  onBackPress,
  onBookPress,
  onHotelPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const room = ROOM_DATA;
  const [activeTab, setActiveTab] = useState('overview');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(2);
  const [numberOfRooms, setNumberOfRooms] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarMode, setCalendarMode] = useState<'checkin' | 'checkout'>('checkin');
  const [currentMonth, setCurrentMonth] = useState(new Date());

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

  const handleShare = useCallback(async () => {
    try {
      await Share.share({
        message: `Check out ${room.name} at ${room.hotelName}!\n${room.description}`,
        url: 'https://stayease.com/room/r1',
      });
    } catch (error) {
      console.log(error);
    }
  }, [room]);

  const handleBookNow = useCallback(() => {
    if (!checkInDate || !checkOutDate) {
      // Show error or open booking modal
      setShowBookingModal(true);
      return;
    }
    onBookPress?.(room.id, checkInDate, checkOutDate, numberOfGuests);
  }, [room.id, checkInDate, checkOutDate, numberOfGuests, onBookPress]);

  const handleDateSelect = useCallback((date: string) => {
    if (calendarMode === 'checkin') {
      setCheckInDate(date);
      if (checkOutDate && date >= checkOutDate) {
        setCheckOutDate('');
      }
      setCalendarMode('checkout');
    } else {
      if (date > checkInDate) {
        setCheckOutDate(date);
        setShowCalendar(false);
        setCalendarMode('checkin');
      }
    }
  }, [calendarMode, checkInDate, checkOutDate]);

  const handleOpenCalendar = useCallback((mode: 'checkin' | 'checkout') => {
    setCalendarMode(mode);
    setShowCalendar(true);
  }, []);

  const displayReviews = showAllReviews ? room.reviews : room.reviews.slice(0, 3);

  const calculateTotalPrice = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const nights = Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24));
    return room.price * nights * numberOfRooms;
  };

  const calculateTax = () => {
    return Math.round(calculateTotalPrice() * 0.12);
  };

  const calculateTotal = () => {
    return calculateTotalPrice() + calculateTax();
  };

  const getNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    return Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24));
  };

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
        data={room.images}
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
        scrollEventThrottle={16}
        snapToInterval={width}
        decelerationRate="fast"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.4)', 'transparent']}
        style={styles.galleryGradient}
      />
    </View>
  );

  const renderOverview = () => (
    <View style={styles.overviewContainer}>
      {/* Room Header */}
      <View style={styles.roomHeader}>
        <View>
          <Text style={styles.roomName}>{room.name}</Text>
          <View style={styles.roomTags}>
            <View style={[styles.roomTag, room.category === 'AC' ? styles.acTag : styles.nonAcTag]}>
              <Text style={styles.roomTagText}>{room.category}</Text>
            </View>
            <View style={[styles.roomTag, styles.typeTag]}>
              <Text style={styles.roomTagText}>{room.type}</Text>
            </View>
          </View>
        </View>
        <View style={styles.roomPriceContainer}>
          <Text style={styles.roomPrice}>${room.price}</Text>
          <Text style={styles.roomPricePerNight}>/ night</Text>
        </View>
      </View>

      {/* Hotel Info */}
      <TouchableOpacity
        style={styles.hotelInfo}
        onPress={onHotelPress}
        activeOpacity={0.7}
      >
        <View style={styles.hotelInfoLeft}>
          <Text style={styles.hotelName}>{room.hotelName}</Text>
          <View style={styles.hotelLocation}>
            <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.hotelLocationText}>{room.hotelLocation}</Text>
          </View>
        </View>
        <View style={styles.hotelRating}>
          <Ionicons name="star" size={16} color={COLORS.warning} />
          <Text style={styles.hotelRatingText}>{room.rating}</Text>
          <Text style={styles.hotelReviewCount}>({room.totalReviews})</Text>
        </View>
      </TouchableOpacity>

      {/* Room Details */}
      <View style={styles.roomDetails}>
        <View style={styles.roomDetailItem}>
          <Ionicons name="people-outline" size={20} color={COLORS.primary} />
          <Text style={styles.roomDetailLabel}>Capacity</Text>
          <Text style={styles.roomDetailValue}>{room.capacity} guests</Text>
        </View>
        <View style={styles.roomDetailDivider} />
        <View style={styles.roomDetailItem}>
          <Ionicons name="bed-outline" size={20} color={COLORS.primary} />
          <Text style={styles.roomDetailLabel}>Bed Type</Text>
          <Text style={styles.roomDetailValue}>{room.bedType}</Text>
        </View>
        <View style={styles.roomDetailDivider} />
        <View style={styles.roomDetailItem}>
          <Ionicons name="resize-outline" size={20} color={COLORS.primary} />
          <Text style={styles.roomDetailLabel}>Size</Text>
          <Text style={styles.roomDetailValue}>{room.size}</Text>
        </View>
      </View>

      {/* Additional Details */}
      <View style={styles.additionalDetails}>
        <View style={styles.additionalDetail}>
          <Ionicons name="eye-outline" size={16} color={COLORS.textLight} />
          <Text style={styles.additionalDetailText}>{room.view}</Text>
        </View>
        <View style={styles.additionalDetail}>
          <Ionicons name="layers-outline" size={16} color={COLORS.textLight} />
          <Text style={styles.additionalDetailText}>Floor: {room.floor}</Text>
        </View>
        <View style={styles.additionalDetail}>
          <Ionicons name="checkmark-circle-outline" size={16} color={COLORS.success} />
          <Text style={styles.additionalDetailText}>{room.available} rooms left</Text>
        </View>
      </View>

      {/* Description */}
      <Text style={styles.descriptionText}>{room.description}</Text>
      <Text style={styles.longDescriptionText}>{room.longDescription}</Text>

      {/* Amenities */}
      <View style={styles.amenitiesSection}>
        <Text style={styles.sectionTitle}>Amenities</Text>
        <View style={styles.amenitiesGrid}>
          {room.amenities.map((amenity) => (
            <View key={amenity.id} style={styles.amenityCard}>
              <View style={styles.amenityIconWrapper}>
                <Ionicons name={amenity.icon as any} size={20} color={COLORS.primary} />
              </View>
              <View style={styles.amenityInfo}>
                <Text style={styles.amenityName}>{amenity.name}</Text>
                <Text style={styles.amenityCategory}>{amenity.category}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* House Rules */}
      <View style={styles.houseRulesSection}>
        <Text style={styles.sectionTitle}>House Rules</Text>
        {room.houseRules.map((rule, index) => (
          <View key={index} style={styles.houseRuleItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
            <Text style={styles.houseRuleText}>{rule}</Text>
          </View>
        ))}
      </View>

      {/* Similar Rooms */}
      <View style={styles.similarRoomsContainer}>
        <Text style={styles.sectionTitle}>Similar Rooms</Text>
        <FlatList
          data={room.similarRooms}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.similarRoomCard} activeOpacity={0.9}>
              <Image source={{ uri: item.image }} style={styles.similarRoomImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.similarRoomGradient}
              >
                <Text style={styles.similarRoomName}>{item.name}</Text>
                <View style={styles.similarRoomBottom}>
                  <Text style={styles.similarRoomPrice}>${item.price}</Text>
                  <View style={styles.similarRoomRating}>
                    <Ionicons name="star" size={12} color={COLORS.warning} />
                    <Text style={styles.similarRoomRatingText}>{item.rating}</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.similarRoomsList}
        />
      </View>
    </View>
  );

  const renderReviews = () => (
    <View style={styles.reviewsContainer}>
      <View style={styles.reviewsHeader}>
        <Text style={styles.sectionTitle}>Guest Reviews</Text>
        <View style={styles.reviewsSummary}>
          <Ionicons name="star" size={18} color={COLORS.warning} />
          <Text style={styles.reviewsAverage}>{room.rating}</Text>
          <Text style={styles.reviewsCount}>({room.totalReviews})</Text>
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

      {room.reviews.length > 3 && (
        <TouchableOpacity
          style={styles.viewAllReviews}
          onPress={() => setShowAllReviews(!showAllReviews)}
          activeOpacity={0.7}
        >
          <Text style={styles.viewAllReviewsText}>
            {showAllReviews ? 'Show Less' : `View All ${room.reviews.length} Reviews`}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderPolicies = () => (
    <View style={styles.policiesContainer}>
      <Text style={styles.sectionTitle}>Policies</Text>
      {room.policies.map((policy, index) => (
        <View key={index} style={styles.policyItem}>
          <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
          <Text style={styles.policyText}>{policy}</Text>
        </View>
      ))}
    </View>
  );

  // =============================================
  // CALENDAR COMPONENT
  // =============================================

  const CalendarComponent = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const [localMonth, setLocalMonth] = useState(currentMonth);

    const getDaysInMonth = (date: Date) => {
      const year = date.getFullYear();
      const month = date.getMonth();
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      return { firstDay, daysInMonth };
    };

    const renderCalendar = () => {
      const { firstDay, daysInMonth } = getDaysInMonth(localMonth);
      const daysArray = [];
      const today = new Date();

      for (let i = 0; i < firstDay; i++) {
        daysArray.push(<View key={`empty-${i}`} style={styles.calendarDayEmpty} />);
      }

      for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(localMonth.getFullYear(), localMonth.getMonth(), i);
        const dateString = date.toISOString().split('T')[0];
        const isToday = date.toDateString() === today.toDateString();
        const isSelected = dateString === checkInDate || dateString === checkOutDate;
        const isInRange = checkInDate && checkOutDate && 
          dateString > checkInDate && dateString < checkOutDate;
        const isAvailable = room.availability.find(a => a.date === dateString)?.available !== false;

        daysArray.push(
          <TouchableOpacity
            key={i}
            style={[
              styles.calendarDay,
              isSelected && styles.calendarDaySelected,
              isInRange && styles.calendarDayInRange,
              isToday && styles.calendarDayToday,
              !isAvailable && styles.calendarDayUnavailable,
            ]}
            onPress={() => isAvailable && handleDateSelect(dateString)}
            disabled={!isAvailable}
          >
            <Text
              style={[
                styles.calendarDayText,
                isSelected && styles.calendarDayTextSelected,
                isInRange && styles.calendarDayTextInRange,
                isToday && styles.calendarDayTextToday,
                !isAvailable && styles.calendarDayTextUnavailable,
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
      const newMonth = new Date(localMonth);
      newMonth.setMonth(newMonth.getMonth() + increment);
      setLocalMonth(newMonth);
    };

    return (
      <View style={styles.calendarContainer}>
        <View style={styles.calendarMonthHeader}>
          <TouchableOpacity onPress={() => changeMonth(-1)}>
            <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.calendarMonthText}>
            {localMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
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
  // RENDER
  // =============================================

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'policies', label: 'Policies' },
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
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'reviews' && renderReviews()}
            {activeTab === 'policies' && renderPolicies()}

            <View style={styles.bottomSpacing} />
          </View>
        </RNAnimated.ScrollView>

        {/* Floating Header */}
        {renderHeader()}

        {/* Fixed Bottom Bar */}
        <View style={styles.bottomBar}>
          <View style={styles.bottomBarContent}>
            <View>
              <View style={styles.bottomBarPriceRow}>
                <Text style={styles.bottomBarPrice}>${room.price}</Text>
                {room.originalPrice > room.price && (
                  <Text style={styles.bottomBarOriginalPrice}>${room.originalPrice}</Text>
                )}
              </View>
              <Text style={styles.bottomBarPerNight}>/ night • {room.available} rooms left</Text>
            </View>
            <TouchableOpacity
              style={styles.bottomBarButton}
              onPress={() => setShowBookingModal(true)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={COLORS.primaryGradient}
                style={styles.bottomBarGradient}
              >
                <Text style={styles.bottomBarButtonText}>Book Now</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* =============================================
            BOOKING MODAL
            ============================================= */}
        <Modal
          visible={showBookingModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowBookingModal(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowBookingModal(false)}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.bookingModal}>
                <View style={styles.bookingModalHeader}>
                  <Text style={styles.bookingModalTitle}>Book Room</Text>
                  <TouchableOpacity
                    onPress={() => setShowBookingModal(false)}
                    style={styles.bookingModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                  {/* Room Info */}
                  <View style={styles.bookingRoomInfo}>
                    <Image source={{ uri: room.images[0] }} style={styles.bookingRoomImage} />
                    <View style={styles.bookingRoomDetails}>
                      <Text style={styles.bookingRoomName}>{room.name}</Text>
                      <Text style={styles.bookingRoomHotel}>{room.hotelName}</Text>
                      <Text style={styles.bookingRoomPrice}>${room.price}/night</Text>
                    </View>
                  </View>

                  {/* Date Selection */}
                  <View style={styles.bookingSection}>
                    <Text style={styles.bookingSectionTitle}>Select Dates</Text>
                    <View style={styles.bookingDatePicker}>
                      <TouchableOpacity
                        style={styles.bookingDateItem}
                        onPress={() => handleOpenCalendar('checkin')}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.bookingDateLabel}>Check-in</Text>
                        <Text style={styles.bookingDateValue}>
                          {checkInDate ? new Date(checkInDate).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          }) : 'Select Date'}
                        </Text>
                        <Ionicons name="calendar-outline" size={18} color={COLORS.primary} />
                      </TouchableOpacity>
                      <View style={styles.bookingDateDivider} />
                      <TouchableOpacity
                        style={styles.bookingDateItem}
                        onPress={() => handleOpenCalendar('checkout')}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.bookingDateLabel}>Check-out</Text>
                        <Text style={styles.bookingDateValue}>
                          {checkOutDate ? new Date(checkOutDate).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          }) : 'Select Date'}
                        </Text>
                        <Ionicons name="calendar-outline" size={18} color={COLORS.primary} />
                      </TouchableOpacity>
                    </View>
                    {checkInDate && checkOutDate && (
                      <Text style={styles.bookingNights}>
                        {getNights()} {getNights() === 1 ? 'night' : 'nights'}
                      </Text>
                    )}
                  </View>

                  {/* Guest Selection */}
                  <View style={styles.bookingSection}>
                    <Text style={styles.bookingSectionTitle}>Guests</Text>
                    <View style={styles.bookingGuestControls}>
                      <TouchableOpacity
                        style={styles.bookingGuestButton}
                        onPress={() => setNumberOfGuests(Math.max(1, numberOfGuests - 1))}
                      >
                        <Ionicons name="remove" size={20} color={COLORS.primary} />
                      </TouchableOpacity>
                      <Text style={styles.bookingGuestCount}>{numberOfGuests}</Text>
                      <TouchableOpacity
                        style={styles.bookingGuestButton}
                        onPress={() => setNumberOfGuests(Math.min(10, numberOfGuests + 1))}
                      >
                        <Ionicons name="add" size={20} color={COLORS.primary} />
                      </TouchableOpacity>
                      <Text style={styles.bookingGuestLabel}>Guests</Text>
                    </View>
                  </View>

                  {/* Rooms Selection */}
                  <View style={styles.bookingSection}>
                    <Text style={styles.bookingSectionTitle}>Number of Rooms</Text>
                    <View style={styles.bookingGuestControls}>
                      <TouchableOpacity
                        style={styles.bookingGuestButton}
                        onPress={() => setNumberOfRooms(Math.max(1, numberOfRooms - 1))}
                      >
                        <Ionicons name="remove" size={20} color={COLORS.primary} />
                      </TouchableOpacity>
                      <Text style={styles.bookingGuestCount}>{numberOfRooms}</Text>
                      <TouchableOpacity
                        style={styles.bookingGuestButton}
                        onPress={() => setNumberOfRooms(Math.min(room.available, numberOfRooms + 1))}
                      >
                        <Ionicons name="add" size={20} color={COLORS.primary} />
                      </TouchableOpacity>
                      <Text style={styles.bookingGuestLabel}>Rooms</Text>
                    </View>
                  </View>

                  {/* Price Summary */}
                  {checkInDate && checkOutDate && (
                    <View style={styles.bookingSummary}>
                      <Text style={styles.bookingSummaryTitle}>Price Summary</Text>
                      <View style={styles.bookingSummaryRow}>
                        <Text style={styles.bookingSummaryLabel}>
                          ${room.price} x {getNights()} nights x {numberOfRooms} room{numberOfRooms > 1 ? 's' : ''}
                        </Text>
                        <Text style={styles.bookingSummaryValue}>
                          ${calculateTotalPrice()}
                        </Text>
                      </View>
                      <View style={styles.bookingSummaryRow}>
                        <Text style={styles.bookingSummaryLabel}>Taxes & Fees (12%)</Text>
                        <Text style={styles.bookingSummaryValue}>${calculateTax()}</Text>
                      </View>
                      <View style={styles.bookingSummaryDivider} />
                      <View style={styles.bookingSummaryRow}>
                        <Text style={styles.bookingSummaryTotal}>Total</Text>
                        <Text style={styles.bookingSummaryTotalValue}>
                          ${calculateTotal()}
                        </Text>
                      </View>
                    </View>
                  )}

                  {/* Book Button */}
                  <TouchableOpacity
                    style={[
                      styles.bookingConfirmButton,
                      (!checkInDate || !checkOutDate) && styles.bookingConfirmButtonDisabled,
                    ]}
                    onPress={handleBookNow}
                    disabled={!checkInDate || !checkOutDate}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={(!checkInDate || !checkOutDate) ? ['#D1D5DB', '#D1D5DB'] : COLORS.primaryGradient}
                      style={styles.bookingConfirmGradient}
                    >
                      <Text style={styles.bookingConfirmText}>
                        {!checkInDate || !checkOutDate ? 'Select Dates' : 'Confirm Booking'}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </ScrollView>
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>

        {/* =============================================
            CALENDAR MODAL
            ============================================= */}
        <Modal
          visible={showCalendar}
          transparent
          animationType="slide"
          onRequestClose={() => {
            setShowCalendar(false);
            setCalendarMode('checkin');
          }}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => {
              setShowCalendar(false);
              setCalendarMode('checkin');
            }}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.calendarModal}>
                <View style={styles.calendarModalHeader}>
                  <Text style={styles.calendarModalTitle}>
                    {calendarMode === 'checkin' ? 'Select Check-in Date' : 'Select Check-out Date'}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setShowCalendar(false);
                      setCalendarMode('checkin');
                    }}
                    style={styles.calendarModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>
                <CalendarComponent />
                <TouchableOpacity
                  style={styles.calendarConfirmButton}
                  onPress={() => {
                    setShowCalendar(false);
                    setCalendarMode('checkin');
                  }}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={COLORS.primaryGradient}
                    style={styles.calendarConfirmGradient}
                  >
                    <Text style={styles.calendarConfirmText}>Confirm Date</Text>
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
  // TABS
  // =============================================

  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING['2xl'],
    paddingVertical: SPACING.md,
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
  // OVERVIEW
  // =============================================

  overviewContainer: {
    padding: SPACING['2xl'],
  },

  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },

  roomName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  roomTags: {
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

  roomPriceContainer: {
    alignItems: 'flex-end',
  },

  roomPrice: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.primary,
  },

  roomPricePerNight: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  hotelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
  },

  hotelInfoLeft: {
    flex: 1,
  },

  hotelName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  hotelLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },

  hotelLocationText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  hotelRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  hotelRatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  hotelReviewCount: {
    fontSize: 12,
    color: COLORS.textLight,
  },

  roomDetails: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },

  roomDetailItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },

  roomDetailLabel: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  roomDetailValue: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  roomDetailDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },

  additionalDetails: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.md,
  },

  additionalDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  additionalDetailText: {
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  amenitiesSection: {
    marginBottom: SPACING['2xl'],
  },

  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },

  amenityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.sm,
    paddingRight: SPACING.md,
    borderRadius: 10,
    width: '48%',
    gap: SPACING.sm,
  },

  amenityIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: COLORS.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },

  amenityInfo: {
    flex: 1,
  },

  amenityName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  amenityCategory: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  houseRulesSection: {
    marginBottom: SPACING['2xl'],
  },

  houseRuleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  houseRuleText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    flex: 1,
  },

  // =============================================
  // REVIEWS
  // =============================================

  reviewsContainer: {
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
  // POLICIES
  // =============================================

  policiesContainer: {
    padding: SPACING['2xl'],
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

  // =============================================
  // SIMILAR ROOMS
  // =============================================

  similarRoomsContainer: {
    marginBottom: SPACING['2xl'],
  },

  similarRoomsList: {
    gap: SPACING.md,
  },

  similarRoomCard: {
    width: 160,
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },

  similarRoomImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  similarRoomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    height: '50%',
    justifyContent: 'flex-end',
  },

  similarRoomName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
  },

  similarRoomBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },

  similarRoomPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  similarRoomRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  similarRoomRatingText: {
    fontSize: 12,
    color: COLORS.white,
  },

  // =============================================
  // BOTTOM BAR
  // =============================================

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING['2xl'],
    paddingVertical: SPACING.md,
    paddingBottom: Platform.OS === 'ios' ? SPACING['3xl'] : SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },

  bottomBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bottomBarPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: SPACING.sm,
  },

  bottomBarPrice: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
  },

  bottomBarOriginalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    color: COLORS.textLight,
  },

  bottomBarPerNight: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  bottomBarButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },

  bottomBarGradient: {
    paddingHorizontal: SPACING['3xl'],
    paddingVertical: SPACING.md,
  },

  bottomBarButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // BOOKING MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  modalBlur: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  bookingModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
    maxHeight: height * 0.92,
  },

  bookingModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  bookingModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  bookingModalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bookingRoomInfo: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },

  bookingRoomImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    resizeMode: 'cover',
  },

  bookingRoomDetails: {
    flex: 1,
    justifyContent: 'center',
  },

  bookingRoomName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  bookingRoomHotel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  bookingRoomPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 2,
  },

  bookingSection: {
    marginBottom: SPACING.lg,
  },

  bookingSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  bookingDatePicker: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },

  bookingDateItem: {
    flex: 1,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 4,
  },

  bookingDateLabel: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  bookingDateValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  bookingDateDivider: {
    width: 1,
    height: 50,
    backgroundColor: COLORS.border,
  },

  bookingNights: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },

  bookingGuestControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  bookingGuestButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  bookingGuestCount: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    minWidth: 30,
    textAlign: 'center',
  },

  bookingGuestLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },

  bookingSummary: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },

  bookingSummaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  bookingSummaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },

  bookingSummaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  bookingSummaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  bookingSummaryDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },

  bookingSummaryTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  bookingSummaryTotalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },

  bookingConfirmButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },

  bookingConfirmButtonDisabled: {
    opacity: 0.6,
  },

  bookingConfirmGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  bookingConfirmText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // CALENDAR MODAL
  // =============================================

  calendarModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
  },

  calendarModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  calendarModalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  calendarModalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  calendarConfirmButton: {
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: SPACING.md,
  },

  calendarConfirmGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  calendarConfirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },

  // =============================================
  // CALENDAR STYLES
  // =============================================

  calendarContainer: {
    padding: SPACING.sm,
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

  calendarDayInRange: {
    backgroundColor: COLORS.primary + '30',
  },

  calendarDayToday: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  calendarDayUnavailable: {
    backgroundColor: COLORS.error + '10',
    opacity: 0.5,
  },

  calendarDayText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },

  calendarDayTextSelected: {
    color: COLORS.white,
    fontWeight: '600',
  },

  calendarDayTextInRange: {
    color: COLORS.primary,
  },

  calendarDayTextToday: {
    fontWeight: '600',
  },

  calendarDayTextUnavailable: {
    color: COLORS.textLight,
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
  // MISC
  // =============================================

  bottomSpacing: {
    height: 100,
  },
});

export default RoomScreen;