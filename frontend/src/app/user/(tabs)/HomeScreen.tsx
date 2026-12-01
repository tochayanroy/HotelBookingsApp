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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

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
  warning: '#F39C12',
  background: '#F8F9FE',
  card: '#FFFFFF',
  cardShadow: 'rgba(108, 99, 255, 0.08)',
  border: '#E8EAF6',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#A0A3BD',
  placeholder: '#C5C7D6',
  white: '#FFFFFF',
  gradientStart: '#6C63FF',
  gradientEnd: '#8B83FF',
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
// MOCK DATA
// =============================================

const CATEGORIES = [
  { id: '1', name: 'All', icon: 'apps-outline' },
  { id: '2', name: 'Hotels', icon: 'business-outline' },
  { id: '3', name: 'Resorts', icon: 'umbrella-outline' },
  { id: '4', name: 'Villas', icon: 'home-outline' },
  { id: '5', name: 'Apartments', icon: 'apartment-outline' },
];

const FEATURED_HOTELS = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    location: 'New York, USA',
    price: 299,
    rating: 4.8,
    reviews: 1240,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'],
    featured: true,
  },
  {
    id: '2',
    name: 'Ocean View Resort',
    location: 'Maldives',
    price: 459,
    rating: 4.9,
    reviews: 856,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    amenities: ['WiFi', 'Pool', 'Beach', 'Bar'],
    featured: true,
  },
  {
    id: '3',
    name: 'Mountain Lodge',
    location: 'Swiss Alps',
    price: 389,
    rating: 4.7,
    reviews: 632,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    amenities: ['WiFi', 'Spa', 'Restaurant', 'Hiking'],
    featured: true,
  },
];

const RECENT_HOTELS = [
  {
    id: '4',
    name: 'City Central Hotel',
    location: 'London, UK',
    price: 199,
    rating: 4.5,
    reviews: 423,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    amenities: ['WiFi', 'Restaurant'],
  },
  {
    id: '5',
    name: 'Beach Paradise Resort',
    location: 'Phuket, Thailand',
    price: 159,
    rating: 4.6,
    reviews: 789,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    amenities: ['WiFi', 'Pool', 'Beach'],
  },
  {
    id: '6',
    name: 'Historic Downtown Inn',
    location: 'Paris, France',
    price: 249,
    rating: 4.4,
    reviews: 356,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    amenities: ['WiFi', 'Restaurant', 'Bar'],
  },
];

// NEW: Recommended Hotels
const RECOMMENDED_HOTELS = [
  {
    id: '7',
    name: 'Sunset Paradise Resort',
    location: 'Bali, Indonesia',
    price: 349,
    rating: 4.9,
    reviews: 1024,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    amenities: ['WiFi', 'Pool', 'Spa', 'Beach'],
    discount: '20% OFF',
  },
  {
    id: '8',
    name: 'Royal Garden Hotel',
    location: 'London, UK',
    price: 279,
    rating: 4.7,
    reviews: 876,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    amenities: ['WiFi', 'Restaurant', 'Bar'],
    discount: '15% OFF',
  },
  {
    id: '9',
    name: 'Sea Breeze Villa',
    location: 'Phuket, Thailand',
    price: 419,
    rating: 4.8,
    reviews: 654,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
    amenities: ['WiFi', 'Pool', 'Beach', 'Spa'],
    discount: '10% OFF',
  },
];

// NEW: Top Rated Hotels
const TOP_RATED_HOTELS = [
  {
    id: '10',
    name: 'Luxury Palace Hotel',
    location: 'Dubai, UAE',
    price: 599,
    rating: 5.0,
    reviews: 2150,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar'],
    rank: '#1',
  },
  {
    id: '11',
    name: 'Mountain View Resort',
    location: 'Swiss Alps',
    price: 459,
    rating: 4.9,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    amenities: ['WiFi', 'Spa', 'Restaurant', 'Hiking'],
    rank: '#2',
  },
  {
    id: '12',
    name: 'Ocean Grand Hotel',
    location: 'Maldives',
    price: 529,
    rating: 4.9,
    reviews: 1643,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    amenities: ['WiFi', 'Pool', 'Beach', 'Bar'],
    rank: '#3',
  },
];

// NEW: Nearby Hotels
const NEARBY_HOTELS = [
  {
    id: '13',
    name: 'City View Inn',
    location: 'New York, USA',
    price: 189,
    rating: 4.3,
    reviews: 534,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    distance: '0.3 miles',
    amenities: ['WiFi', 'Restaurant'],
  },
  {
    id: '14',
    name: 'Riverside Hotel',
    location: 'New York, USA',
    price: 219,
    rating: 4.4,
    reviews: 678,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    distance: '0.7 miles',
    amenities: ['WiFi', 'Bar', 'Restaurant'],
  },
  {
    id: '15',
    name: 'Central Park Suite',
    location: 'New York, USA',
    price: 329,
    rating: 4.6,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    distance: '1.2 miles',
    amenities: ['WiFi', 'Pool', 'Spa'],
  },
];

const TOP_DESTINATIONS = [
  {
    id: '1',
    name: 'Bali',
    country: 'Indonesia',
    hotels: 1240,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
  },
  {
    id: '2',
    name: 'Paris',
    country: 'France',
    hotels: 2350,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
  },
  {
    id: '3',
    name: 'Tokyo',
    country: 'Japan',
    hotels: 1890,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
  },
  {
    id: '4',
    name: 'Dubai',
    country: 'UAE',
    hotels: 2100,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
  },
];

// =============================================
// COMPONENTS
// =============================================

interface HomeScreenProps {
  onHotelPress?: (hotelId: string) => void;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
  onCategoryPress?: (categoryId: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  onHotelPress,
  onSearchPress,
  onNotificationPress,
  onProfilePress,
  onCategoryPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [selectedCategory, setSelectedCategory] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [userName, setUserName] = useState('John');

  // Animation values
  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-20);
  const searchOpacity = useSharedValue(0);
  const contentOpacity = useSharedValue(0);

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    headerOpacity.value = withTiming(1, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    headerTranslateY.value = withTiming(0, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    setTimeout(() => {
      searchOpacity.value = withTiming(1, {
        duration: 400,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }, 200);

    setTimeout(() => {
      contentOpacity.value = withTiming(1, {
        duration: 400,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }, 400);
  }, []);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const searchAnimatedStyle = useAnimatedStyle(() => ({
    opacity: searchOpacity.value,
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);

  const handleCategoryPress = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategoryPress?.(categoryId);
  }, [onCategoryPress]);

  const handleSearchFocus = useCallback(() => {
    onSearchPress?.();
  }, [onSearchPress]);

  const renderCategoryItem = useCallback(({ item }: { item: typeof CATEGORIES[0] }) => {
    const isSelected = selectedCategory === item.id;
    return (
      <TouchableOpacity
        style={[styles.categoryItem, isSelected && styles.categoryItemSelected]}
        onPress={() => handleCategoryPress(item.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.categoryIconWrapper, isSelected && styles.categoryIconWrapperSelected]}>
          <Ionicons
            name={item.icon as any}
            size={22}
            color={isSelected ? COLORS.white : COLORS.textSecondary}
          />
        </View>
        <Text style={[styles.categoryName, isSelected && styles.categoryNameSelected]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  }, [selectedCategory, handleCategoryPress]);

  const renderFeaturedHotel = useCallback(({ item }: { item: typeof FEATURED_HOTELS[0] }) => (
    <TouchableOpacity
      style={styles.featuredCard}
      onPress={() => onHotelPress?.(item.id)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.featuredImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.featuredGradient}
      >
        <View style={styles.featuredBadge}>
          <Ionicons name="star" size={14} color={COLORS.white} />
          <Text style={styles.featuredRating}>{item.rating}</Text>
        </View>
        <View style={styles.featuredContent}>
          <Text style={styles.featuredName}>{item.name}</Text>
          <Text style={styles.featuredLocation}>{item.location}</Text>
          <View style={styles.featuredPriceRow}>
            <Text style={styles.featuredPrice}>${item.price}</Text>
            <Text style={styles.featuredPricePerNight}>/ night</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  ), [onHotelPress]);

  // NEW: Recommended Hotel Card
  const renderRecommendedHotel = useCallback(({ item }: { item: typeof RECOMMENDED_HOTELS[0] }) => (
    <TouchableOpacity
      style={styles.recommendedCard}
      onPress={() => onHotelPress?.(item.id)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.recommendedImage} />
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>{item.discount}</Text>
      </View>
      <View style={styles.recommendedContent}>
        <View style={styles.recommendedHeader}>
          <Text style={styles.recommendedName} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.recommendedRating}>
            <Ionicons name="star" size={14} color={COLORS.warning} />
            <Text style={styles.recommendedRatingText}>{item.rating}</Text>
          </View>
        </View>
        <View style={styles.recommendedLocationRow}>
          <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
          <Text style={styles.recommendedLocation} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
        <View style={styles.recommendedAmenities}>
          {item.amenities.slice(0, 3).map((amenity, index) => (
            <View key={index} style={styles.amenityChip}>
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
        </View>
        <View style={styles.recommendedPriceRow}>
          <Text style={styles.recommendedPrice}>${item.price}</Text>
          <Text style={styles.recommendedPricePerNight}>/ night</Text>
        </View>
      </View>
    </TouchableOpacity>
  ), [onHotelPress]);

  // NEW: Top Rated Hotel Card
  const renderTopRatedHotel = useCallback(({ item }: { item: typeof TOP_RATED_HOTELS[0] }) => (
    <TouchableOpacity
      style={styles.topRatedCard}
      onPress={() => onHotelPress?.(item.id)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.topRatedImage} />
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>{item.rank}</Text>
      </View>
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)']}
        style={styles.topRatedGradient}
      >
        <Text style={styles.topRatedName}>{item.name}</Text>
        <Text style={styles.topRatedLocation}>{item.location}</Text>
        <View style={styles.topRatedBottomRow}>
          <View style={styles.topRatedRating}>
            <Ionicons name="star" size={16} color={COLORS.warning} />
            <Text style={styles.topRatedRatingText}>{item.rating}</Text>
            <Text style={styles.topRatedReviews}>({item.reviews})</Text>
          </View>
          <Text style={styles.topRatedPrice}>${item.price}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  ), [onHotelPress]);

  // NEW: Nearby Hotel Card
  const renderNearbyHotel = useCallback(({ item }: { item: typeof NEARBY_HOTELS[0] }) => (
    <TouchableOpacity
      style={styles.nearbyCard}
      onPress={() => onHotelPress?.(item.id)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.nearbyImage} />
      <View style={styles.distanceBadge}>
        <Ionicons name="location" size={12} color={COLORS.white} />
        <Text style={styles.distanceText}>{item.distance}</Text>
      </View>
      <View style={styles.nearbyContent}>
        <Text style={styles.nearbyName} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.nearbyLocationRow}>
          <Ionicons name="location-outline" size={12} color={COLORS.textLight} />
          <Text style={styles.nearbyLocation} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
        <View style={styles.nearbyBottomRow}>
          <View style={styles.nearbyRating}>
            <Ionicons name="star" size={12} color={COLORS.warning} />
            <Text style={styles.nearbyRatingText}>{item.rating}</Text>
          </View>
          <Text style={styles.nearbyPrice}>${item.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  ), [onHotelPress]);

  const renderRecentHotel = useCallback(({ item }: { item: typeof RECENT_HOTELS[0] }) => (
    <TouchableOpacity
      style={styles.recentCard}
      onPress={() => onHotelPress?.(item.id)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.recentImage} />
      <View style={styles.recentContent}>
        <View style={styles.recentHeader}>
          <Text style={styles.recentName} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.recentRating}>
            <Ionicons name="star" size={14} color={COLORS.warning} />
            <Text style={styles.recentRatingText}>{item.rating}</Text>
          </View>
        </View>
        <View style={styles.recentLocationRow}>
          <Ionicons name="location-outline" size={14} color={COLORS.textLight} />
          <Text style={styles.recentLocation} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
        <View style={styles.recentAmenities}>
          {item.amenities.slice(0, 3).map((amenity, index) => (
            <View key={index} style={styles.amenityChip}>
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
        </View>
        <View style={styles.recentPriceRow}>
          <Text style={styles.recentPrice}>${item.price}</Text>
          <Text style={styles.recentPricePerNight}>/ night</Text>
        </View>
      </View>
    </TouchableOpacity>
  ), [onHotelPress]);

  const renderDestinationItem = useCallback(({ item }: { item: typeof TOP_DESTINATIONS[0] }) => (
    <TouchableOpacity style={styles.destinationCard} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.destinationImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)']}
        style={styles.destinationGradient}
      >
        <Text style={styles.destinationName}>{item.name}</Text>
        <Text style={styles.destinationCountry}>{item.country}</Text>
        <Text style={styles.destinationHotels}>{item.hotels} hotels</Text>
      </LinearGradient>
    </TouchableOpacity>
  ), []);

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* =============================================
            HEADER
            ============================================= */}
        <Animated.View style={[styles.header, headerAnimatedStyle]}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.userName}>{userName}</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onNotificationPress}
              activeOpacity={0.7}
            >
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationCount}>3</Text>
              </View>
              <Ionicons name="notifications-outline" size={24} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onProfilePress}
              activeOpacity={0.7}
            >
              <View style={styles.profileAvatar}>
                <Text style={styles.profileInitial}>{userName[0]}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* =============================================
            SEARCH BAR
            ============================================= */}
        <Animated.View style={[styles.searchContainer, searchAnimatedStyle]}>
          <TouchableOpacity
            style={styles.searchWrapper}
            onPress={handleSearchFocus}
            activeOpacity={0.8}
          >
            <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for hotels, destinations..."
              placeholderTextColor={COLORS.placeholder}
              value={searchQuery}
              onChangeText={setSearchQuery}
              editable={false}
              pointerEvents="none"
            />
            <View style={styles.searchFilters}>
              <Ionicons name="options-outline" size={20} color={COLORS.primary} />
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* =============================================
            MAIN CONTENT
            ============================================= */}
        <Animated.View style={[styles.content, contentAnimatedStyle]}>
          {/* Categories */}
          <View style={styles.categoriesContainer}>
            <FlatList
              data={CATEGORIES}
              renderItem={renderCategoryItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesList}
            />
          </View>

          {/* Featured Hotels */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Featured Hotels</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={FEATURED_HOTELS}
              renderItem={renderFeaturedHotel}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
              snapToInterval={width * 0.7 + SPACING.lg}
              decelerationRate="fast"
            />
          </View>

          {/* NEW: Recommended Hotels */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Recommended Hotels</Text>
                <View style={styles.recommendedIcon}>
                  <Ionicons name="sparkles" size={16} color={COLORS.primary} />
                </View>
              </View>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={RECOMMENDED_HOTELS}
              renderItem={renderRecommendedHotel}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recommendedList}
            />
          </View>

          {/* NEW: Top Rated Hotels */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Top Rated Hotels</Text>
                <View style={styles.topRatedIcon}>
                  <Ionicons name="trophy" size={16} color={COLORS.warning} />
                </View>
              </View>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={TOP_RATED_HOTELS}
              renderItem={renderTopRatedHotel}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.topRatedList}
            />
          </View>

          {/* Top Destinations */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top Destinations</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={TOP_DESTINATIONS}
              renderItem={renderDestinationItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.destinationsList}
            />
          </View>

          {/* NEW: Nearby Hotels */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Nearby Hotels</Text>
                <View style={styles.nearbyIcon}>
                  <Ionicons name="compass" size={16} color={COLORS.success} />
                </View>
              </View>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={NEARBY_HOTELS}
              renderItem={renderNearbyHotel}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.nearbyList}
            />
          </View>

          {/* Recently Viewed */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recently Viewed</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {RECENT_HOTELS.map((hotel) => (
              <View key={hotel.id}>
                {renderRecentHotel({ item: hotel })}
              </View>
            ))}
          </View>

          {/* Bottom Spacing */}
          <View style={styles.bottomSpacing} />
        </Animated.View>
      </ScrollView>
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

  scrollView: {
    flex: 1,
  },

  // =============================================
  // HEADER
  // =============================================

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING['2xl'],
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
  },

  headerLeft: {
    flex: 1,
  },

  greeting: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 2,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  iconButton: {
    position: 'relative',
  },

  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },

  notificationCount: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
  },

  profileAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // SEARCH BAR
  // =============================================

  searchContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.lg,
  },

  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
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

  searchFilters: {
    padding: SPACING.xs,
  },

  // =============================================
  // CATEGORIES
  // =============================================

  categoriesContainer: {
    marginBottom: SPACING['2xl'],
  },

  categoriesList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.md,
  },

  categoryItem: {
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 12,
    backgroundColor: 'transparent',
  },

  categoryItemSelected: {
    backgroundColor: COLORS.primary,
  },

  categoryIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },

  categoryIconWrapperSelected: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  categoryName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  categoryNameSelected: {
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

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // =============================================
  // FEATURED HOTELS
  // =============================================

  featuredList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.lg,
  },

  featuredCard: {
    width: width * 0.7,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
  },

  featuredImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },

  featuredGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    justifyContent: 'flex-end',
    height: '60%',
  },

  featuredBadge: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 8,
    gap: 4,
  },

  featuredRating: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },

  featuredContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  featuredName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 2,
  },

  featuredLocation: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SPACING.xs,
  },

  featuredPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },

  featuredPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
  },

  featuredPricePerNight: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginLeft: 4,
  },

  // =============================================
  // RECOMMENDED HOTELS (NEW)
  // =============================================

  recommendedList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.md,
  },

  recommendedCard: {
    width: width * 0.6,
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

  recommendedImage: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },

  recommendedIcon: {
    backgroundColor: COLORS.primaryLight,
    padding: 4,
    borderRadius: 12,
  },

  discountBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },

  discountText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
  },

  recommendedContent: {
    padding: SPACING.md,
  },

  recommendedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },

  recommendedName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginRight: SPACING.sm,
  },

  recommendedRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  recommendedRatingText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  recommendedLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },

  recommendedLocation: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 2,
  },

  recommendedAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },

  recommendedPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: SPACING.xs,
  },

  recommendedPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },

  recommendedPricePerNight: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },

  // =============================================
  // TOP RATED HOTELS (NEW)
  // =============================================

  topRatedList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.md,
  },

  topRatedCard: {
    width: width * 0.65,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },

  topRatedImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },

  topRatedIcon: {
    backgroundColor: COLORS.warning,
    padding: 4,
    borderRadius: 12,
  },

  rankBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: COLORS.warning,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },

  rankText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.white,
  },

  topRatedGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    justifyContent: 'flex-end',
    height: '55%',
  },

  topRatedName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 2,
  },

  topRatedLocation: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: SPACING.xs,
  },

  topRatedBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  topRatedRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  topRatedRatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
  },

  topRatedReviews: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
  },

  topRatedPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // NEARBY HOTELS (NEW)
  // =============================================

  nearbyList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.md,
  },

  nearbyCard: {
    width: width * 0.55,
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

  nearbyImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },

  nearbyIcon: {
    backgroundColor: COLORS.success,
    padding: 4,
    borderRadius: 12,
  },

  distanceBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 2,
  },

  distanceText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.white,
  },

  nearbyContent: {
    padding: SPACING.md,
  },

  nearbyName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },

  nearbyLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },

  nearbyLocation: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginLeft: 2,
  },

  nearbyBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },

  nearbyRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  nearbyRatingText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  nearbyPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },

  // =============================================
  // DESTINATIONS
  // =============================================

  destinationsList: {
    paddingHorizontal: SPACING['2xl'],
    gap: SPACING.md,
  },

  destinationCard: {
    width: 140,
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },

  destinationImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  destinationGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    justifyContent: 'flex-end',
    height: '60%',
  },

  destinationName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  destinationCountry: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 1,
  },

  destinationHotels: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },

  // =============================================
  // RECENT HOTELS
  // =============================================

  recentCard: {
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

  recentImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    resizeMode: 'cover',
  },

  recentContent: {
    flex: 1,
    paddingLeft: SPACING.md,
    paddingVertical: SPACING.xs,
  },

  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },

  recentName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginRight: SPACING.sm,
  },

  recentRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  recentRatingText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  recentLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },

  recentLocation: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 2,
  },

  recentAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },

  amenityChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },

  amenityText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  recentPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 'auto',
  },

  recentPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
  },

  recentPricePerNight: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },

  // =============================================
  // CONTENT
  // =============================================

  content: {
    paddingBottom: SPACING.md,
  },

  bottomSpacing: {
    height: SPACING['3xl'],
  },
});

// =============================================
// EXPORT
// =============================================

export default HomeScreen;