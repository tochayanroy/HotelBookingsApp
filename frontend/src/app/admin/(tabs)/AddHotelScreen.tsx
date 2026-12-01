import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  Platform,
  Dimensions,
  Alert,
  KeyboardAvoidingView,
  Switch,
  ActivityIndicator,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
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
};

const AMENITIES_LIST = [
  'WiFi',
  'Parking',
  'Pool',
  'Spa',
  'Gym',
  'Restaurant',
  'Bar',
  'Room Service',
  'Air Conditioning',
  'Breakfast',
  'Airport Shuttle',
  'Pets Allowed',
  'Family Rooms',
  'Non-Smoking Rooms',
  'Business Center',
  'Meeting Rooms',
  'Laundry Service',
  'Elevator',
  'Wheelchair Access',
  'Beachfront',
];

// =============================================
// COMPONENT
// =============================================

interface AddHotelScreenProps {
  onSave?: (hotelData: HotelFormData) => void;
  onCancel?: () => void;
  initialData?: Partial<HotelFormData>;
}

interface HotelFormData {
  name: string;
  description: string;
  contact: string;
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  starRating: number;
  amenities: string[];
  policies: string[];
  thumbnail: string | null;
  images: string[];
}

const AddHotelScreen: React.FC<AddHotelScreenProps> = ({
  onSave,
  onCancel,
  initialData,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [formData, setFormData] = useState<HotelFormData>({
    name: initialData?.name || '',
    description: initialData?.description || '',
    contact: initialData?.contact || '',
    address: initialData?.address || '',
    location: initialData?.location || { latitude: 0, longitude: 0 },
    starRating: initialData?.starRating || 0,
    amenities: initialData?.amenities || [],
    policies: initialData?.policies || [''],
    thumbnail: initialData?.thumbnail || null,
    images: initialData?.images || [],
  });

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(formData.amenities);
  const [showAmenitiesPicker, setShowAmenitiesPicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const handleInputChange = useCallback((field: keyof HotelFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const handleStarRating = useCallback((rating: number) => {
    setFormData((prev) => ({
      ...prev,
      starRating: rating,
    }));
  }, []);

  const handleAddPolicy = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      policies: [...prev.policies, ''],
    }));
  }, []);

  const handleRemovePolicy = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      policies: prev.policies.filter((_, i) => i !== index),
    }));
  }, []);

  const handlePolicyChange = useCallback((index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      policies: prev.policies.map((policy, i) => (i === index ? value : policy)),
    }));
  }, []);

  const handleToggleAmenity = useCallback((amenity: string) => {
    setSelectedAmenities((prev) => {
      if (prev.includes(amenity)) {
        return prev.filter((a) => a !== amenity);
      } else {
        return [...prev, amenity];
      }
    });
  }, []);

  const handleConfirmAmenities = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      amenities: selectedAmenities,
    }));
    setShowAmenitiesPicker(false);
  }, [selectedAmenities]);

  const pickImage = useCallback(async (isThumbnail: boolean = true) => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Please grant permission to access your photos.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        if (isThumbnail) {
          setFormData((prev) => ({ ...prev, thumbnail: uri }));
        } else {
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, uri],
          }));
        }
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  }, []);

  const removeImage = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  }, []);

  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Hotel name is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact information is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (formData.starRating === 0) {
      newErrors.starRating = 'Please select a star rating';
    }
    if (!formData.thumbnail) {
      newErrors.thumbnail = 'Please upload a thumbnail image';
    }
    if (formData.policies.some((p) => !p.trim())) {
      newErrors.policies = 'All policies must be filled';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Filter out empty policies
      const cleanedPolicies = formData.policies.filter((p) => p.trim() !== '');
      
      const hotelData = {
        ...formData,
        policies: cleanedPolicies,
      };

      onSave?.(hotelData);
      Alert.alert('Success', 'Hotel added successfully!');
    } catch (error) {
      console.error('Error saving hotel:', error);
      Alert.alert('Error', 'Failed to save hotel. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, onSave]);

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const renderStarRating = () => {
    return (
      <View style={styles.starRatingContainer}>
        <Text style={styles.label}>Star Rating</Text>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => handleStarRating(star)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={star <= formData.starRating ? 'star' : 'star-outline'}
                size={36}
                color={star <= formData.starRating ? COLORS.warning : COLORS.textLight}
                style={styles.starIcon}
              />
            </TouchableOpacity>
          ))}
          {formData.starRating > 0 && (
            <Text style={styles.starRatingText}>{formData.starRating} Star{formData.starRating > 1 ? 's' : ''}</Text>
          )}
        </View>
        {errors.starRating && (
          <Text style={styles.errorText}>{errors.starRating}</Text>
        )}
      </View>
    );
  };

  const renderThumbnailPicker = () => {
    return (
      <View style={styles.thumbnailContainer}>
        <Text style={styles.label}>Thumbnail Image</Text>
        <TouchableOpacity
          style={styles.thumbnailPicker}
          onPress={() => pickImage(true)}
          activeOpacity={0.8}
        >
          {formData.thumbnail ? (
            <Image source={{ uri: formData.thumbnail }} style={styles.thumbnailImage} />
          ) : (
            <View style={styles.thumbnailPlaceholder}>
              <Ionicons name="image-outline" size={48} color={COLORS.textLight} />
              <Text style={styles.thumbnailPlaceholderText}>Tap to add thumbnail</Text>
              <Text style={styles.thumbnailPlaceholderSubtext}>Recommended: 16:9 ratio</Text>
            </View>
          )}
        </TouchableOpacity>
        {errors.thumbnail && (
          <Text style={styles.errorText}>{errors.thumbnail}</Text>
        )}
      </View>
    );
  };

  const renderAdditionalImages = () => {
    return (
      <View style={styles.imagesContainer}>
        <Text style={styles.label}>Additional Images</Text>
        <View style={styles.imagesGrid}>
          {formData.images.map((uri, index) => (
            <View key={index} style={styles.imageItem}>
              <Image source={{ uri }} style={styles.imageItemImage} />
              <TouchableOpacity
                style={styles.imageItemRemove}
                onPress={() => removeImage(index)}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle" size={24} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity
            style={styles.imageAddButton}
            onPress={() => pickImage(false)}
            activeOpacity={0.7}
          >
            <Ionicons name="add" size={32} color={COLORS.primary} />
            <Text style={styles.imageAddText}>Add Image</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderAmenitiesSection = () => {
    return (
      <View style={styles.amenitiesContainer}>
        <Text style={styles.label}>Amenities</Text>
        <TouchableOpacity
          style={styles.amenitiesPickerButton}
          onPress={() => setShowAmenitiesPicker(true)}
          activeOpacity={0.7}
        >
          <View style={styles.amenitiesPickerContent}>
            <Ionicons name="options-outline" size={20} color={COLORS.primary} />
            <Text style={styles.amenitiesPickerText}>
              {formData.amenities.length > 0
                ? `${formData.amenities.length} amenities selected`
                : 'Select amenities'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
        </TouchableOpacity>

        {formData.amenities.length > 0 && (
          <View style={styles.selectedAmenities}>
            {formData.amenities.map((amenity) => (
              <View key={amenity} style={styles.amenityChip}>
                <Text style={styles.amenityChipText}>{amenity}</Text>
                <TouchableOpacity
                  onPress={() => handleToggleAmenity(amenity)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="close" size={14} color={COLORS.textLight} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  const renderPoliciesSection = () => {
    return (
      <View style={styles.policiesContainer}>
        <Text style={styles.label}>Policies</Text>
        {formData.policies.map((policy, index) => (
          <View key={index} style={styles.policyInputContainer}>
            <View style={styles.policyInputWrapper}>
              <Text style={styles.policyNumber}>{index + 1}.</Text>
              <TextInput
                style={[styles.policyInput, errors.policies && styles.inputError]}
                placeholder="Enter policy..."
                placeholderTextColor={COLORS.placeholder}
                value={policy}
                onChangeText={(text) => handlePolicyChange(index, text)}
                multiline
                maxLength={200}
              />
            </View>
            {formData.policies.length > 1 && (
              <TouchableOpacity
                style={styles.policyRemoveButton}
                onPress={() => handleRemovePolicy(index)}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle" size={24} color={COLORS.error} />
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity
          style={styles.addPolicyButton}
          onPress={handleAddPolicy}
          activeOpacity={0.7}
        >
          <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
          <Text style={styles.addPolicyText}>Add Policy</Text>
        </TouchableOpacity>
        {errors.policies && (
          <Text style={styles.errorText}>{errors.policies}</Text>
        )}
      </View>
    );
  };

  // =============================================
  // RENDER
  // =============================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerBackButton}
            onPress={onCancel}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Hotel</Text>
          <View style={styles.headerRight} />
        </View>

        <Animated.ScrollView
          style={[styles.scrollView, animatedStyle]}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Name */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Hotel Name</Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              placeholder="Enter hotel name..."
              placeholderTextColor={COLORS.placeholder}
              value={formData.name}
              onChangeText={(text) => handleInputChange('name', text)}
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          {/* Description */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea, errors.description && styles.inputError]}
              placeholder="Enter hotel description..."
              placeholderTextColor={COLORS.placeholder}
              value={formData.description}
              onChangeText={(text) => handleInputChange('description', text)}
              multiline
              numberOfLines={6}
              maxLength={1000}
            />
            <Text style={styles.characterCount}>
              {formData.description.length}/1000
            </Text>
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
          </View>

          {/* Contact */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contact</Text>
            <TextInput
              style={[styles.input, errors.contact && styles.inputError]}
              placeholder="Enter contact number or email..."
              placeholderTextColor={COLORS.placeholder}
              value={formData.contact}
              onChangeText={(text) => handleInputChange('contact', text)}
            />
            {errors.contact && <Text style={styles.errorText}>{errors.contact}</Text>}
          </View>

          {/* Address */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, errors.address && styles.inputError]}
              placeholder="Enter hotel address..."
              placeholderTextColor={COLORS.placeholder}
              value={formData.address}
              onChangeText={(text) => handleInputChange('address', text)}
              multiline
              numberOfLines={2}
            />
            {errors.address && <Text style={styles.errorText}>{errors.address}</Text>}
          </View>

          {/* Location (Lat/Long) */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Location (Optional)</Text>
            <View style={styles.locationRow}>
              <View style={styles.locationInput}>
                <Text style={styles.locationLabel}>Latitude</Text>
                <TextInput
                  style={styles.locationInputField}
                  placeholder="0.0000"
                  placeholderTextColor={COLORS.placeholder}
                  value={formData.location.latitude.toString()}
                  onChangeText={(text) => {
                    const lat = parseFloat(text) || 0;
                    handleInputChange('location', {
                      ...formData.location,
                      latitude: lat,
                    });
                  }}
                  keyboardType="decimal-pad"
                />
              </View>
              <View style={styles.locationInput}>
                <Text style={styles.locationLabel}>Longitude</Text>
                <TextInput
                  style={styles.locationInputField}
                  placeholder="0.0000"
                  placeholderTextColor={COLORS.placeholder}
                  value={formData.location.longitude.toString()}
                  onChangeText={(text) => {
                    const lng = parseFloat(text) || 0;
                    handleInputChange('location', {
                      ...formData.location,
                      longitude: lng,
                    });
                  }}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
          </View>

          {/* Star Rating */}
          {renderStarRating()}

          {/* Thumbnail */}
          {renderThumbnailPicker()}

          {/* Additional Images */}
          {renderAdditionalImages()}

          {/* Amenities */}
          {renderAmenitiesSection()}

          {/* Policies */}
          {renderPoliciesSection()}

          {/* Submit Button */}
          <View style={styles.submitContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onCancel}
              activeOpacity={0.7}
              disabled={isSubmitting}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.8}
              disabled={isSubmitting}
            >
              <LinearGradient
                colors={COLORS.primaryGradient}
                style={styles.submitGradient}
              >
                {isSubmitting ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <Text style={styles.submitButtonText}>Add Hotel</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomSpacing} />
        </Animated.ScrollView>

        {/* =============================================
            AMENITIES PICKER MODAL
            ============================================= */}
        {showAmenitiesPicker && (
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowAmenitiesPicker(false)}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.amenitiesModal}>
                <View style={styles.amenitiesModalHeader}>
                  <Text style={styles.amenitiesModalTitle}>Select Amenities</Text>
                  <TouchableOpacity
                    onPress={() => setShowAmenitiesPicker(false)}
                    style={styles.amenitiesModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <View style={styles.amenitiesSearchContainer}>
                  <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
                  <TextInput
                    style={styles.amenitiesSearchInput}
                    placeholder="Search amenities..."
                    placeholderTextColor={COLORS.placeholder}
                    // Add search functionality if needed
                  />
                </View>

                <ScrollView
                  style={styles.amenitiesList}
                  showsVerticalScrollIndicator={false}
                >
                  {AMENITIES_LIST.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <TouchableOpacity
                        key={amenity}
                        style={[
                          styles.amenityItem,
                          isSelected && styles.amenityItemSelected,
                        ]}
                        onPress={() => handleToggleAmenity(amenity)}
                        activeOpacity={0.7}
                      >
                        <View style={styles.amenityItemLeft}>
                          <Ionicons
                            name={isSelected ? 'checkbox' : 'square-outline'}
                            size={22}
                            color={isSelected ? COLORS.primary : COLORS.textLight}
                          />
                          <Text
                            style={[
                              styles.amenityItemText,
                              isSelected && styles.amenityItemTextSelected,
                            ]}
                          >
                            {amenity}
                          </Text>
                        </View>
                        {isSelected && (
                          <Ionicons name="checkmark-circle" size={22} color={COLORS.success} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                <TouchableOpacity
                  style={styles.amenitiesConfirmButton}
                  onPress={handleConfirmAmenities}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={COLORS.primaryGradient}
                    style={styles.amenitiesConfirmGradient}
                  >
                    <Text style={styles.amenitiesConfirmText}>
                      Confirm ({selectedAmenities.length} selected)
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </BlurView>
          </TouchableOpacity>
        )}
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
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerBackButton: {
    padding: SPACING.xs,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  headerRight: {
    width: 40,
  },

  // =============================================
  // SCROLL VIEW
  // =============================================

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: SPACING['2xl'],
    paddingTop: SPACING['2xl'],
    paddingBottom: SPACING['4xl'],
  },

  // =============================================
  // INPUTS
  // =============================================

  inputContainer: {
    marginBottom: SPACING['2xl'],
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
    paddingTop: SPACING.md,
  },

  inputError: {
    borderColor: COLORS.error,
    borderWidth: 2,
  },

  errorText: {
    fontSize: 12,
    color: COLORS.error,
    marginTop: 4,
  },

  characterCount: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
    textAlign: 'right',
  },

  // =============================================
  // LOCATION
  // =============================================

  locationRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },

  locationInput: {
    flex: 1,
  },

  locationLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 4,
  },

  locationInputField: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  // =============================================
  // STAR RATING
  // =============================================

  starRatingContainer: {
    marginBottom: SPACING['2xl'],
  },

  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },

  starIcon: {
    marginRight: 2,
  },

  starRatingText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },

  // =============================================
  // THUMBNAIL
  // =============================================

  thumbnailContainer: {
    marginBottom: SPACING['2xl'],
  },

  thumbnailPicker: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },

  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  thumbnailPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },

  thumbnailPlaceholderText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },

  thumbnailPlaceholderSubtext: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },

  // =============================================
  // ADDITIONAL IMAGES
  // =============================================

  imagesContainer: {
    marginBottom: SPACING['2xl'],
  },

  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },

  imageItem: {
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },

  imageItemImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  imageItemRemove: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: COLORS.white,
    borderRadius: 12,
  },

  imageAddButton: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },

  imageAddText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  // =============================================
  // AMENITIES
  // =============================================

  amenitiesContainer: {
    marginBottom: SPACING['2xl'],
  },

  amenitiesPickerButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  amenitiesPickerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },

  amenitiesPickerText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  selectedAmenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },

  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '15',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    gap: 4,
  },

  amenityChipText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
  },

  // =============================================
  // POLICIES
  // =============================================

  policiesContainer: {
    marginBottom: SPACING['2xl'],
  },

  policyInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },

  policyInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
  },

  policyNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginRight: SPACING.sm,
  },

  policyInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.xs,
    minHeight: 40,
  },

  policyRemoveButton: {
    marginLeft: SPACING.sm,
  },

  addPolicyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
  },

  addPolicyText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
  },

  // =============================================
  // SUBMIT
  // =============================================

  submitContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  submitButton: {
    flex: 2,
    borderRadius: 14,
    overflow: 'hidden',
  },

  submitGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  bottomSpacing: {
    height: 40,
  },

  // =============================================
  // AMENITIES MODAL
  // =============================================

  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },

  modalBlur: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  amenitiesModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
    maxHeight: height * 0.85,
  },

  amenitiesModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  amenitiesModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  amenitiesModalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  amenitiesSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  amenitiesSearchInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },

  amenitiesList: {
    maxHeight: height * 0.5,
  },

  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  amenityItemSelected: {
    backgroundColor: COLORS.primary + '05',
  },

  amenityItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  amenityItemText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  amenityItemTextSelected: {
    color: COLORS.primary,
    fontWeight: '500',
  },

  amenitiesConfirmButton: {
    marginTop: SPACING.lg,
    borderRadius: 14,
    overflow: 'hidden',
  },

  amenitiesConfirmGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  amenitiesConfirmText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default AddHotelScreen;