import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Image,
  StatusBar,
  Platform,
  Dimensions,
  RefreshControl,
  Modal,
  Animated as RNAnimated,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  Easing,
  FadeInDown,
  FadeIn,
  SlideInRight,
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
};

// =============================================
// ENHANCED MOCK DATA BY LOCATION
// =============================================

// Location data
const LOCATIONS = {
  bali: {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Island of the Gods - Paradise awaits',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    rating: 4.8,
    hotelsCount: 1240,
  },
  paris: {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    description: 'City of Love & Lights',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
    rating: 4.7,
    hotelsCount: 2350,
  },
  tokyo: {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    description: 'Where tradition meets future',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    rating: 4.9,
    hotelsCount: 1890,
  },
  dubai: {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    description: 'Ultra-modern desert metropolis',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
    rating: 4.6,
    hotelsCount: 2100,
  },
  newyork: {
    id: 'newyork',
    name: 'New York',
    country: 'USA',
    description: 'The city that never sleeps',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9',
    rating: 4.5,
    hotelsCount: 3200,
  },
  london: {
    id: 'london',
    name: 'London',
    country: 'UK',
    description: 'Royal heritage and modern vibes',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad',
    rating: 4.6,
    hotelsCount: 2800,
  },
  thailand: {
    id: 'thailand',
    name: 'Phuket',
    country: 'Thailand',
    description: 'Tropical paradise beaches',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    rating: 4.7,
    hotelsCount: 1560,
  },
  swiss: {
    id: 'swiss',
    name: 'Swiss Alps',
    country: 'Switzerland',
    description: 'Majestic mountain escapes',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    rating: 4.9,
    hotelsCount: 890,
  },
};

// Hotels data by location
const HOTELS_BY_LOCATION: Record<string, any[]> = {
  bali: [
    {
      id: 'b1',
      name: 'Ayana Resort and Spa',
      location: 'Jimbaran, Bali',
      price: 399,
      originalPrice: 599,
      rating: 4.9,
      reviews: 2845,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      amenities: ['Ocean View', 'Private Pool', 'Spa', 'Fine Dining', 'Beach Access'],
      description: 'Luxurious cliff-top resort with stunning ocean views and world-class amenities.',
      discount: 33,
      featured: true,
      type: 'Resort',
      distance: '0.5 km',
    },
    {
      id: 'b2',
      name: 'The Legian Bali',
      location: 'Seminyak, Bali',
      price: 299,
      originalPrice: 449,
      rating: 4.8,
      reviews: 2134,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
      amenities: ['Beach Front', 'Infinity Pool', 'Restaurant', 'Bar', 'Spa'],
      description: 'Beachfront luxury with traditional Balinese architecture and modern comforts.',
      discount: 33,
      featured: false,
      type: 'Hotel',
      distance: '0.2 km',
    },
    {
      id: 'b3',
      name: 'Four Seasons Bali',
      location: 'Ubud, Bali',
      price: 459,
      originalPrice: 689,
      rating: 4.9,
      reviews: 1678,
      image: 'https://images.unsplash.com/photo-1573842168631-1e9d4a3df56e',
      amenities: ['Rice Field View', 'Private Villa', 'Spa', 'Yoga', 'Restaurant'],
      description: 'Nestled in the heart of Ubud with breathtaking rice terrace views.',
      discount: 33,
      featured: true,
      type: 'Resort',
      distance: '1.2 km',
    },
    {
      id: 'b4',
      name: 'W Bali - Seminyak',
      location: 'Seminyak, Bali',
      price: 249,
      originalPrice: 349,
      rating: 4.6,
      reviews: 1567,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
      amenities: ['Beach Front', 'Rooftop Bar', 'Pool', 'Restaurant', 'Nightlife'],
      description: 'Stylish beachfront hotel with vibrant nightlife and modern amenities.',
      discount: 28,
      featured: false,
      type: 'Hotel',
      distance: '0.8 km',
    },
  ],
  paris: [
    {
      id: 'p1',
      name: 'Le Meurice',
      location: 'Paris, France',
      price: 899,
      originalPrice: 1299,
      rating: 4.9,
      reviews: 2341,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
      amenities: ['Eiffel View', 'Michelin Star', 'Spa', 'Concierge', 'Luxury Suite'],
      description: 'Historic luxury hotel overlooking the Tuileries Garden with palace-style elegance.',
      discount: 30,
      featured: true,
      type: 'Palace',
      distance: '0.3 km',
    },
    {
      id: 'p2',
      name: 'Hotel Plaza Athenee',
      location: 'Paris, France',
      price: 759,
      originalPrice: 999,
      rating: 4.8,
      reviews: 1876,
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a',
      amenities: ['Eiffel View', 'Indoor Pool', 'Spa', 'Restaurant', 'Bar'],
      description: 'Iconic Avenue Montaigne hotel with views of the Eiffel Tower.',
      discount: 24,
      featured: false,
      type: 'Luxury Hotel',
      distance: '0.6 km',
    },
    {
      id: 'p3',
      name: 'The Ritz Paris',
      location: 'Paris, France',
      price: 1099,
      originalPrice: 1499,
      rating: 4.9,
      reviews: 2890,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
      amenities: ['Historic', 'Spa', 'Fine Dining', 'Garden', 'Bar'],
      description: 'World-famous palace hotel with legendary service and exquisite decor.',
      discount: 26,
      featured: true,
      type: 'Palace',
      distance: '0.4 km',
    },
  ],
  tokyo: [
    {
      id: 't1',
      name: 'Aman Tokyo',
      location: 'Tokyo, Japan',
      price: 799,
      originalPrice: 1099,
      rating: 4.9,
      reviews: 1567,
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
      amenities: ['City View', 'Onsen', 'Spa', 'Michelin Star', 'Sky Bar'],
      description: 'Luxurious urban sanctuary in the heart of Tokyo with panoramic city views.',
      discount: 27,
      featured: true,
      type: 'Luxury Hotel',
      distance: '0.1 km',
    },
    {
      id: 't2',
      name: 'Park Hyatt Tokyo',
      location: 'Tokyo, Japan',
      price: 599,
      originalPrice: 799,
      rating: 4.8,
      reviews: 2134,
      image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26',
      amenities: ['City View', 'Pool', 'Spa', 'Restaurant', 'Bar'],
      description: 'Iconic hotel featured in Lost in Translation with stunning city views.',
      discount: 25,
      featured: false,
      type: 'Hotel',
      distance: '0.3 km',
    },
  ],
  dubai: [
    {
      id: 'd1',
      name: 'Burj Al Arab',
      location: 'Dubai, UAE',
      price: 1499,
      originalPrice: 2199,
      rating: 4.9,
      reviews: 3456,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
      amenities: ['Sea View', 'Helipad', 'Private Beach', 'Spa', 'Fine Dining'],
      description: 'Iconic sail-shaped luxury hotel with unparalleled service and amenities.',
      discount: 31,
      featured: true,
      type: 'Palace',
      distance: '0.2 km',
    },
    {
      id: 'd2',
      name: 'Atlantis The Palm',
      location: 'Dubai, UAE',
      price: 899,
      originalPrice: 1299,
      rating: 4.7,
      reviews: 2890,
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
      amenities: ['Sea View', 'Water Park', 'Aquarium', 'Restaurant', 'Beach'],
      description: 'Luxury resort on the Palm Jumeirah with underwater suites and attractions.',
      discount: 30,
      featured: false,
      type: 'Resort',
      distance: '0.5 km',
    },
  ],
  newyork: [
    {
      id: 'n1',
      name: 'The Ritz-Carlton New York',
      location: 'New York, USA',
      price: 899,
      originalPrice: 1199,
      rating: 4.8,
      reviews: 2345,
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9',
      amenities: ['City View', 'Spa', 'Restaurant', 'Bar', 'Concierge'],
      description: 'Luxury hotel in the heart of Manhattan with stunning skyline views.',
      discount: 25,
      featured: true,
      type: 'Luxury Hotel',
      distance: '0.1 km',
    },
    {
      id: 'n2',
      name: 'The Plaza Hotel',
      location: 'New York, USA',
      price: 699,
      originalPrice: 899,
      rating: 4.7,
      reviews: 1876,
      image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7',
      amenities: ['Central Park View', 'Spa', 'Restaurant', 'Bar', 'Shopping'],
      description: 'Iconic Central Park South hotel with timeless elegance and luxury.',
      discount: 22,
      featured: false,
      type: 'Hotel',
      distance: '0.3 km',
    },
  ],
  london: [
    {
      id: 'l1',
      name: 'The Ritz London',
      location: 'London, UK',
      price: 999,
      originalPrice: 1399,
      rating: 4.9,
      reviews: 2890,
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad',
      amenities: ['City View', 'Spa', 'Michelin Star', 'Bar', 'Afternoon Tea'],
      description: 'Legendary hotel with classic British luxury and impeccable service.',
      discount: 28,
      featured: true,
      type: 'Palace',
      distance: '0.2 km',
    },
    {
      id: 'l2',
      name: 'The Savoy',
      location: 'London, UK',
      price: 799,
      originalPrice: 1099,
      rating: 4.8,
      reviews: 2134,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
      amenities: ['River View', 'Spa', 'Restaurant', 'Bar', 'Theatre'],
      description: 'Historic hotel on the Strand with art deco elegance and river views.',
      discount: 27,
      featured: false,
      type: 'Hotel',
      distance: '0.4 km',
    },
  ],
  thailand: [
    {
      id: 'th1',
      name: 'The Shore at Katathani',
      location: 'Phuket, Thailand',
      price: 349,
      originalPrice: 499,
      rating: 4.8,
      reviews: 1567,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
      amenities: ['Ocean View', 'Private Pool', 'Spa', 'Restaurant', 'Beach'],
      description: 'Luxury beachfront resort with stunning Andaman Sea views.',
      discount: 30,
      featured: true,
      type: 'Resort',
      distance: '0.1 km',
    },
    {
      id: 'th2',
      name: 'Anantara Phuket',
      location: 'Phuket, Thailand',
      price: 299,
      originalPrice: 399,
      rating: 4.7,
      reviews: 1345,
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
      amenities: ['Beach Front', 'Pool', 'Spa', 'Restaurant', 'Bar'],
      description: 'Tropical resort with traditional Thai hospitality and modern comforts.',
      discount: 25,
      featured: false,
      type: 'Hotel',
      distance: '0.3 km',
    },
  ],
  swiss: [
    {
      id: 's1',
      name: 'Badrutt\'s Palace Hotel',
      location: 'Swiss Alps, Switzerland',
      price: 799,
      originalPrice: 1199,
      rating: 4.9,
      reviews: 1876,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
      amenities: ['Mountain View', 'Spa', 'Fine Dining', 'Ski Access', 'Pool'],
      description: 'Historic luxury hotel in St. Moritz with spectacular Alpine views.',
      discount: 33,
      featured: true,
      type: 'Palace',
      distance: '0.5 km',
    },
    {
      id: 's2',
      name: 'The Chedi Andermatt',
      location: 'Swiss Alps, Switzerland',
      price: 599,
      originalPrice: 799,
      rating: 4.8,
      reviews: 1432,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
      amenities: ['Mountain View', 'Spa', 'Restaurant', 'Bar', 'Ski Access'],
      description: 'Contemporary Alpine resort with traditional Swiss hospitality.',
      discount: 25,
      featured: false,
      type: 'Resort',
      distance: '0.8 km',
    },
  ],
};

// Special Offers by location
const SPECIAL_OFFERS_BY_LOCATION: Record<string, any[]> = {
  bali: [
    {
      id: 'bo1',
      title: 'Bali Spa Retreat',
      description: '7 nights with daily spa treatments',
      discount: '25%',
      price: 2499,
      originalPrice: 3332,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef',
      color: ['#6C63FF', '#8B83FF'],
      validUntil: '2024-12-31',
      code: 'BALISPA25',
    },
    {
      id: 'bo2',
      title: 'Romantic Getaway',
      description: '5 nights with candlelight dinner',
      discount: '20%',
      price: 1899,
      originalPrice: 2374,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      color: ['#FF6584', '#FF8FA3'],
      validUntil: '2024-11-30',
      code: 'ROMANCE20',
    },
  ],
  paris: [
    {
      id: 'po1',
      title: 'Paris Luxury Package',
      description: '3 nights with Eiffel Tower view',
      discount: '30%',
      price: 2999,
      originalPrice: 4284,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
      color: ['#FF6B6B', '#EE5A24'],
      validUntil: '2024-12-15',
      code: 'PARIS30',
    },
  ],
  tokyo: [
    {
      id: 'to1',
      title: 'Tokyo Discovery',
      description: '5 nights with city tour package',
      discount: '25%',
      price: 2499,
      originalPrice: 3332,
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
      color: ['#2ECC71', '#00B894'],
      validUntil: '2024-12-20',
      code: 'TOKYO25',
    },
  ],
};

// Reviews by hotel
const REVIEWS_BY_HOTEL: Record<string, any[]> = {
  'b1': [
    {
      id: 'r1',
      user: 'Sarah M.',
      rating: 5,
      date: '2024-11-15',
      comment: 'Absolutely stunning resort! The views are breathtaking and service is impeccable.',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
      id: 'r2',
      user: 'James K.',
      rating: 4,
      date: '2024-11-10',
      comment: 'Beautiful property with amazing amenities. A bit pricey but worth every penny.',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    },
    {
      id: 'r3',
      user: 'Emma W.',
      rating: 5,
      date: '2024-11-05',
      comment: 'Best hotel experience ever! The infinity pool is incredible.',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    },
  ],
  'p1': [
    {
      id: 'r4',
      user: 'Alex R.',
      rating: 5,
      date: '2024-11-12',
      comment: 'Luxury at its finest! The Michelin-star restaurant is a must-try.',
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
    },
  ],
};

// Filter options
const FILTER_OPTIONS = {
  priceRanges: [
    { id: 'all', label: 'All Prices' },
    { id: 'budget', label: 'Budget (< $150)' },
    { id: 'mid', label: 'Mid ($150 - $400)' },
    { id: 'luxury', label: 'Luxury ($400+)' },
  ],
  propertyTypes: [
    { id: 'all', label: 'All Types' },
    { id: 'hotel', label: 'Hotels' },
    { id: 'resort', label: 'Resorts' },
    { id: 'palace', label: 'Palaces' },
    { id: 'luxury', label: 'Luxury Hotels' },
  ],
  rating: [
    { id: 'all', label: 'All Ratings' },
    { id: '4.5', label: '4.5+' },
    { id: '4', label: '4.0+' },
    { id: '3.5', label: '3.5+' },
  ],
};

// =============================================
// COMPONENT
// =============================================

interface HotelsListScreenProps {
  locationId?: string;
  onHotelPress?: (hotelId: string) => void;
  onBackPress?: () => void;
  onFilterPress?: () => void;
  onSortPress?: () => void;
  onOfferPress?: (offerId: string) => void;
}

const HotelsListScreen: React.FC<HotelsListScreenProps> = ({
  locationId = 'bali',
  onHotelPress,
  onBackPress,
  onFilterPress,
  onSortPress,
  onOfferPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [showHotelDetail, setShowHotelDetail] = useState(false);

  // Animation values
  const headerOpacity = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const filterOpacity = useSharedValue(0);

  // Get location data
  const location = LOCATIONS[locationId as keyof typeof LOCATIONS] || LOCATIONS.bali;
  const hotels = HOTELS_BY_LOCATION[locationId] || HOTELS_BY_LOCATION.bali;
  const specialOffers = SPECIAL_OFFERS_BY_LOCATION[locationId] || SPECIAL_OFFERS_BY_LOCATION.bali;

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
    filterOpacity.value = withTiming(1, {
      duration: 300,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, []);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const filterAnimatedStyle = useAnimatedStyle(() => ({
    opacity: filterOpacity.value,
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);

  const handleFilterPress = useCallback((filterId: string) => {
    setSelectedFilter(filterId);
  }, []);

  const handleHotelPress = useCallback((hotel: any) => {
    setSelectedHotel(hotel);
    setShowHotelDetail(true);
    onHotelPress?.(hotel.id);
  }, [onHotelPress]);

  const getFilteredHotels = useCallback(() => {
    let filtered = hotels;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Price range filter
    if (selectedPriceRange !== 'all') {
      if (selectedPriceRange === 'budget') {
        filtered = filtered.filter(hotel => hotel.price < 150);
      } else if (selectedPriceRange === 'mid') {
        filtered = filtered.filter(hotel => hotel.price >= 150 && hotel.price <= 400);
      } else if (selectedPriceRange === 'luxury') {
        filtered = filtered.filter(hotel => hotel.price > 400);
      }
    }

    // Property type filter
    if (selectedPropertyType !== 'all') {
      filtered = filtered.filter(hotel =>
        hotel.type.toLowerCase().includes(selectedPropertyType.toLowerCase())
      );
    }

    // Rating filter
    if (selectedRating !== 'all') {
      filtered = filtered.filter(hotel => hotel.rating >= parseFloat(selectedRating));
    }

    // Sorting
    if (sortBy === 'price_low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popularity') {
      filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [hotels, searchQuery, selectedPriceRange, selectedPropertyType, selectedRating, sortBy]);

  const filteredHotels = getFilteredHotels();

  const renderHotelCard = useCallback(({ item }: { item: any }) => {
    if (viewMode === 'grid') {
      return (
        <TouchableOpacity
          style={styles.gridCard}
          onPress={() => handleHotelPress(item)}
          activeOpacity={0.9}
        >
          <View style={styles.gridImageContainer}>
            <Image source={{ uri: item.image }} style={styles.gridImage} />
            {item.discount > 0 && (
              <View style={styles.gridDiscountBadge}>
                <Text style={styles.gridDiscountText}>-{item.discount}%</Text>
              </View>
            )}
            {item.featured && (
              <View style={styles.gridFeaturedBadge}>
                <Ionicons name="star" size={10} color={COLORS.white} />
                <Text style={styles.gridFeaturedText}>Featured</Text>
              </View>
            )}
            <View style={styles.gridRatingBadge}>
              <Ionicons name="star" size={12} color={COLORS.warning} />
              <Text style={styles.gridRatingText}>{item.rating}</Text>
            </View>
          </View>
          <View style={styles.gridContent}>
            <Text style={styles.gridName} numberOfLines={1}>{item.name}</Text>
            <View style={styles.gridLocation}>
              <Ionicons name="location-outline" size={12} color={COLORS.textLight} />
              <Text style={styles.gridLocationText} numberOfLines={1}>{item.location}</Text>
            </View>
            <View style={styles.gridAmenities}>
              {item.amenities.slice(0, 2).map((amenity: string, index: number) => (
                <View key={index} style={styles.gridAmenityChip}>
                  <Text style={styles.gridAmenityText}>{amenity}</Text>
                </View>
              ))}
              {item.amenities.length > 2 && (
                <Text style={styles.gridAmenityMore}>+{item.amenities.length - 2}</Text>
              )}
            </View>
            <View style={styles.gridPriceRow}>
              <View>
                <Text style={styles.gridPrice}>${item.price}</Text>
                {item.originalPrice > item.price && (
                  <Text style={styles.gridOriginalPrice}>${item.originalPrice}</Text>
                )}
              </View>
              <Text style={styles.gridPricePerNight}>/ night</Text>
            </View>
          </View>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        style={styles.hotelCard}
        onPress={() => handleHotelPress(item)}
        activeOpacity={0.9}
      >
        <Image source={{ uri: item.image }} style={styles.hotelImage} />
        <View style={styles.hotelContent}>
          <View style={styles.hotelHeader}>
            <View style={styles.hotelNameContainer}>
              <Text style={styles.hotelName} numberOfLines={1}>{item.name}</Text>
              {item.featured && (
                <View style={styles.hotelFeaturedBadge}>
                  <Ionicons name="star" size={10} color={COLORS.white} />
                  <Text style={styles.hotelFeaturedText}>Featured</Text>
                </View>
              )}
            </View>
            <TouchableOpacity style={styles.wishlistBtn}>
              <Ionicons name="heart-outline" size={20} color={COLORS.textLight} />
            </TouchableOpacity>
          </View>
          <View style={styles.hotelLocation}>
            <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.hotelLocationText}>{item.location}</Text>
          </View>
          <View style={styles.hotelRating}>
            <Ionicons name="star" size={14} color={COLORS.warning} />
            <Text style={styles.hotelRatingText}>{item.rating}</Text>
            <Text style={styles.hotelReviews}>({item.reviews} reviews)</Text>
          </View>
          <View style={styles.hotelAmenities}>
            {item.amenities.slice(0, 4).map((amenity: string, index: number) => (
              <View key={index} style={styles.hotelAmenityChip}>
                <Text style={styles.hotelAmenityText}>{amenity}</Text>
              </View>
            ))}
          </View>
          <View style={styles.hotelBottom}>
            <View style={styles.hotelPriceContainer}>
              <Text style={styles.hotelPrice}>${item.price}</Text>
              {item.originalPrice > item.price && (
                <Text style={styles.hotelOriginalPrice}>${item.originalPrice}</Text>
              )}
              <Text style={styles.hotelPricePerNight}>/ night</Text>
            </View>
            {item.discount > 0 && (
              <View style={styles.hotelDiscountBadge}>
                <Text style={styles.hotelDiscountText}>Save {item.discount}%</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }, [viewMode, handleHotelPress]);

  const renderSpecialOffer = useCallback(({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.specialOfferCard}
      onPress={() => onOfferPress?.(item.id)}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.image }} style={styles.specialOfferImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.specialOfferGradient}
      >
        <View style={styles.specialOfferContent}>
          <View style={styles.specialOfferHeader}>
            <Text style={styles.specialOfferTitle}>{item.title}</Text>
            <View style={styles.specialOfferDiscount}>
              <Text style={styles.specialOfferDiscountText}>{item.discount}</Text>
            </View>
          </View>
          <Text style={styles.specialOfferDescription}>{item.description}</Text>
          <View style={styles.specialOfferFooter}>
            <Text style={styles.specialOfferPrice}>${item.price}</Text>
            <Text style={styles.specialOfferOriginalPrice}>${item.originalPrice}</Text>
            <View style={styles.specialOfferCode}>
              <Text style={styles.specialOfferCodeText}>CODE: {item.code}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  ), [onOfferPress]);

  const renderFilterChip = useCallback((label: string, id: string, selected: string) => (
    <TouchableOpacity
      style={[styles.filterChip, selected === id && styles.filterChipSelected]}
      onPress={() => handleFilterPress(id)}
      activeOpacity={0.7}
    >
      <Text style={[styles.filterChipText, selected === id && styles.filterChipTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  ), [handleFilterPress]);

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* =============================================
          HEADER
          ============================================= */}
      <Animated.View style={[styles.headerContainer, headerAnimatedStyle]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>{location.name}</Text>
            <View style={styles.headerSubtitle}>
              <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.headerLocation}>{location.country}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.headerAction}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <View style={styles.headerActionBadge}>
              <Text style={styles.headerActionBadgeText}>{filteredHotels.length}</Text>
            </View>
            <Ionicons name="map-outline" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={20} color={COLORS.primary} />
            <TextInput
              style={styles.searchInput}
              placeholder={`Search hotels in ${location.name}...`}
              placeholderTextColor={COLORS.placeholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Location Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Ionicons name="bed-outline" size={16} color={COLORS.primary} />
            <Text style={styles.statText}>{location.hotelsCount} Hotels</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="star" size={16} color={COLORS.warning} />
            <Text style={styles.statText}>{location.rating} Rating</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="people-outline" size={16} color={COLORS.success} />
            <Text style={styles.statText}>Popular</Text>
          </View>
        </View>
      </Animated.View>

      {/* =============================================
          FILTER BAR
          ============================================= */}
      <Animated.View style={[styles.filterBar, filterAnimatedStyle]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterBarContent}
        >
          {FILTER_OPTIONS.priceRanges.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[styles.filterBarItem, selectedPriceRange === filter.id && styles.filterBarItemSelected]}
              onPress={() => setSelectedPriceRange(filter.id)}
              activeOpacity={0.7}
            >
              <Text style={[styles.filterBarText, selectedPriceRange === filter.id && styles.filterBarTextSelected]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* =============================================
          MAIN CONTENT
          ============================================= */}
      <Animated.ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        contentContainerStyle={styles.scrollViewContent}
      >
        <Animated.View style={[styles.content, contentAnimatedStyle]}>
          {/* Special Offers */}
          {specialOffers.length > 0 && (
            <View style={styles.sectionContainer}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionHeaderLeft}>
                  <Text style={styles.sectionTitle}>Special Offers</Text>
                  <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>🔥 Hot Deals</Text>
                  </View>
                </View>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={styles.seeAllText}>View All</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={specialOffers}
                renderItem={renderSpecialOffer}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.specialOffersList}
                snapToInterval={width * 0.8 + SPACING.lg}
                decelerationRate="fast"
              />
            </View>
          )}

          {/* Hotels Count & Controls */}
          <View style={styles.controlsContainer}>
            <Text style={styles.resultsCount}>
              {filteredHotels.length} hotels found
            </Text>
            <View style={styles.controlsRight}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={viewMode === 'list' ? 'grid-outline' : 'list-outline'}
                  size={20}
                  color={COLORS.primary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => setShowSortModal(true)}
                activeOpacity={0.7}
              >
                <Ionicons name="swap-vertical-outline" size={20} color={COLORS.primary} />
                <Text style={styles.sortLabel}>Sort</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Hotels List */}
          {filteredHotels.length > 0 ? (
            viewMode === 'grid' ? (
              <View style={styles.gridContainer}>
                {filteredHotels.map((hotel) => (
                  <View key={hotel.id} style={styles.gridItemWrapper}>
                    {renderHotelCard({ item: hotel })}
                  </View>
                ))}
              </View>
            ) : (
              filteredHotels.map((hotel) => (
                <View key={hotel.id}>
                  {renderHotelCard({ item: hotel })}
                </View>
              ))
            )
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={60} color={COLORS.textLight} />
              <Text style={styles.emptyStateTitle}>No Hotels Found</Text>
              <Text style={styles.emptyStateDescription}>
                Try adjusting your filters or search criteria
              </Text>
            </View>
          )}

          {/* Bottom Spacing */}
          <View style={styles.bottomSpacing} />
        </Animated.View>
      </Animated.ScrollView>

      {/* =============================================
          SORT MODAL
          ============================================= */}
      <Modal
        visible={showSortModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSortModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSortModal(false)}
        >
          <BlurView intensity={20} style={styles.blurView}>
            <View style={styles.sortModal}>
              <View style={styles.sortModalHeader}>
                <Text style={styles.sortModalTitle}>Sort By</Text>
                <TouchableOpacity onPress={() => setShowSortModal(false)}>
                  <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>
              {[
                { id: 'recommended', label: 'Recommended' },
                { id: 'price_low', label: 'Price: Low to High' },
                { id: 'price_high', label: 'Price: High to Low' },
                { id: 'rating', label: 'Highest Rating' },
                { id: 'popularity', label: 'Most Popular' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[styles.sortOption, sortBy === option.id && styles.sortOptionSelected]}
                  onPress={() => {
                    setSortBy(option.id);
                    setShowSortModal(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.sortOptionText, sortBy === option.id && styles.sortOptionTextSelected]}>
                    {option.label}
                  </Text>
                  {sortBy === option.id && (
                    <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </BlurView>
        </TouchableOpacity>
      </Modal>

      {/* =============================================
          HOTEL DETAIL MODAL
          ============================================= */}
      <Modal
        visible={showHotelDetail}
        transparent
        animationType="slide"
        onRequestClose={() => setShowHotelDetail(false)}
      >
        <SafeAreaView style={styles.detailModal}>
          <TouchableOpacity
            style={styles.detailCloseButton}
            onPress={() => setShowHotelDetail(false)}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={24} color={COLORS.white} />
          </TouchableOpacity>
          {selectedHotel && (
            <ScrollView style={styles.detailScrollView} showsVerticalScrollIndicator={false}>
              <Image source={{ uri: selectedHotel.image }} style={styles.detailImage} />
              <View style={styles.detailContent}>
                <View style={styles.detailHeader}>
                  <View>
                    <Text style={styles.detailName}>{selectedHotel.name}</Text>
                    <View style={styles.detailLocation}>
                      <Ionicons name="location-outline" size={16} color={COLORS.textLight} />
                      <Text style={styles.detailLocationText}>{selectedHotel.location}</Text>
                    </View>
                  </View>
                  <View style={styles.detailRating}>
                    <Ionicons name="star" size={20} color={COLORS.warning} />
                    <Text style={styles.detailRatingText}>{selectedHotel.rating}</Text>
                  </View>
                </View>

                <View style={styles.detailStats}>
                  <View style={styles.detailStat}>
                    <Ionicons name="people-outline" size={18} color={COLORS.primary} />
                    <Text style={styles.detailStatText}>{selectedHotel.reviews} Reviews</Text>
                  </View>
                  <View style={styles.detailStat}>
                    <Ionicons name="time-outline" size={18} color={COLORS.primary} />
                    <Text style={styles.detailStatText}>Check-in: 2 PM</Text>
                  </View>
                </View>

                <Text style={styles.detailDescription}>{selectedHotel.description}</Text>

                <View style={styles.detailAmenities}>
                  <Text style={styles.detailSectionTitle}>Amenities</Text>
                  <View style={styles.detailAmenitiesList}>
                    {selectedHotel.amenities.map((amenity: string, index: number) => (
                      <View key={index} style={styles.detailAmenityItem}>
                        <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                        <Text style={styles.detailAmenityText}>{amenity}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.detailPriceSection}>
                  <View>
                    <Text style={styles.detailPrice}>${selectedHotel.price}</Text>
                    {selectedHotel.originalPrice > selectedHotel.price && (
                      <Text style={styles.detailOriginalPrice}>${selectedHotel.originalPrice}</Text>
                    )}
                    <Text style={styles.detailPricePerNight}>/ night</Text>
                  </View>
                  <TouchableOpacity style={styles.detailBookButton} activeOpacity={0.8}>
                    <LinearGradient
                      colors={COLORS.primaryGradient}
                      style={styles.detailBookGradient}
                    >
                      <Text style={styles.detailBookText}>Book Now</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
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

  // =============================================
  // HEADER
  // =============================================

  headerContainer: {
    backgroundColor: COLORS.background,
    paddingBottom: SPACING.md,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    paddingTop: SPACING.md,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },

  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  headerSubtitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  headerLocation: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
    position: 'relative',
  },

  headerActionBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
    zIndex: 1,
  },

  headerActionBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // SEARCH
  // =============================================

  searchContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginTop: SPACING.md,
  },

  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },

  // =============================================
  // STATS
  // =============================================

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingHorizontal: SPACING['2xl'],
  },

  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  statText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  statDivider: {
    width: 1,
    height: 16,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.lg,
  },

  // =============================================
  // FILTER BAR
  // =============================================

  filterBar: {
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },

  filterBarContent: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.sm,
  },

  filterBarItem: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  filterBarItemSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterBarText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  filterBarTextSelected: {
    color: COLORS.white,
  },

  // =============================================
  // SECTIONS
  // =============================================

  sectionContainer: {
    marginBottom: SPACING['2xl'],
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.lg,
  },

  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  sectionBadge: {
    backgroundColor: COLORS.accent + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },

  sectionBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.accent,
  },

  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // =============================================
  // SPECIAL OFFERS
  // =============================================

  specialOffersList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.lg,
  },

  specialOfferCard: {
    width: width * 0.8,
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
  },

  specialOfferImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  specialOfferGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    height: '60%',
    justifyContent: 'flex-end',
  },

  specialOfferContent: {
    gap: 4,
  },

  specialOfferHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  specialOfferTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },

  specialOfferDiscount: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },

  specialOfferDiscountText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },

  specialOfferDescription: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },

  specialOfferFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: 4,
  },

  specialOfferPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
  },

  specialOfferOriginalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    color: 'rgba(255,255,255,0.6)',
  },

  specialOfferCode: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },

  specialOfferCodeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.white,
  },

  // =============================================
  // CONTROLS
  // =============================================

  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.lg,
  },

  resultsCount: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  controlsRight: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },

  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 4,
  },

  sortLabel: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
  },

  // =============================================
  // HOTEL CARD (LIST VIEW)
  // =============================================

  hotelCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginHorizontal: SPACING['2xl'],
    marginBottom: SPACING.md,
    padding: SPACING.sm,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  hotelImage: {
    width: 120,
    height: 140,
    borderRadius: 12,
    resizeMode: 'cover',
  },

  hotelContent: {
    flex: 1,
    paddingLeft: SPACING.md,
    paddingVertical: SPACING.xs,
  },

  hotelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  hotelNameContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },

  hotelName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  hotelFeaturedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },

  hotelFeaturedText: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.white,
  },

  wishlistBtn: {
    padding: 4,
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
    marginTop: 4,
  },

  hotelRatingText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  hotelReviews: {
    fontSize: 12,
    color: COLORS.textLight,
  },

  hotelAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
  },

  hotelAmenityChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },

  hotelAmenityText: {
    fontSize: 9,
    color: COLORS.textSecondary,
  },

  hotelBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 4,
  },

  hotelPriceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },

  hotelPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },

  hotelOriginalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    color: COLORS.textLight,
  },

  hotelPricePerNight: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  hotelDiscountBadge: {
    backgroundColor: COLORS.success + '15',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },

  hotelDiscountText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.success,
  },

  // =============================================
  // GRID VIEW
  // =============================================

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.md,
  },

  gridItemWrapper: {
    width: (width - SPACING['2xl'] * 2 - SPACING.md) / 2,
  },

  gridCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  gridImageContainer: {
    position: 'relative',
  },

  gridImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },

  gridDiscountBadge: {
    position: 'absolute',
    top: SPACING.xs,
    left: SPACING.xs,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },

  gridDiscountText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
  },

  gridFeaturedBadge: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    gap: 2,
  },

  gridFeaturedText: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.white,
  },

  gridRatingBadge: {
    position: 'absolute',
    bottom: SPACING.xs,
    left: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    gap: 2,
  },

  gridRatingText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.white,
  },

  gridContent: {
    padding: SPACING.sm,
  },

  gridName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  gridLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },

  gridLocationText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  gridAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
  },

  gridAmenityChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },

  gridAmenityText: {
    fontSize: 8,
    color: COLORS.textSecondary,
  },

  gridAmenityMore: {
    fontSize: 8,
    color: COLORS.textLight,
  },

  gridPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 4,
  },

  gridPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },

  gridOriginalPrice: {
    fontSize: 10,
    textDecorationLine: 'line-through',
    color: COLORS.textLight,
  },

  gridPricePerNight: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  // =============================================
  // EMPTY STATE
  // =============================================

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING['5xl'],
    paddingHorizontal: SPACING['4xl'],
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
  // SCROLL VIEW
  // =============================================

  scrollView: {
    flex: 1,
  },

  scrollViewContent: {
    paddingBottom: SPACING['3xl'],
  },

  content: {
    paddingTop: SPACING.lg,
  },

  bottomSpacing: {
    height: SPACING['3xl'],
  },

  // =============================================
  // SORT MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  blurView: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  sortModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 10,
  },

  sortModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  sortModalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  sortOptionSelected: {
    borderBottomColor: COLORS.primary,
  },

  sortOptionText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },

  sortOptionTextSelected: {
    color: COLORS.primary,
    fontWeight: '600',
  },

  // =============================================
  // HOTEL DETAIL MODAL
  // =============================================

  detailModal: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  detailCloseButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: SPACING['2xl'],
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailScrollView: {
    flex: 1,
  },

  detailImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },

  detailContent: {
    padding: SPACING['2xl'],
    marginTop: -20,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },

  detailName: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  detailLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  detailLocationText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  detailRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
  },

  detailRatingText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  detailStats: {
    flexDirection: 'row',
    gap: SPACING['2xl'],
    marginBottom: SPACING.lg,
  },

  detailStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  detailStatText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  detailDescription: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },

  detailSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  detailAmenities: {
    marginBottom: SPACING['2xl'],
  },

  detailAmenitiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },

  detailAmenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    width: '48%',
  },

  detailAmenityText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  detailPriceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  detailPrice: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.primary,
  },

  detailOriginalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    color: COLORS.textLight,
  },

  detailPricePerNight: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  detailBookButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },

  detailBookGradient: {
    paddingHorizontal: SPACING['3xl'],
    paddingVertical: SPACING.md,
  },

  detailBookText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // FILTER CHIPS
  // =============================================

  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  filterChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterChipText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  filterChipTextSelected: {
    color: COLORS.white,
  },
});

// =============================================
// EXPORT
// =============================================

export default HotelsListScreen;