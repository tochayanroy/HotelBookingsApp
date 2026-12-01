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
import { Picker } from '@react-native-picker/picker';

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

const ROOM_TYPES = [
  { label: 'Standard', value: 'Standard' },
  { label: 'Deluxe', value: 'Deluxe' },
  { label: 'Premium', value: 'Premium' },
  { label: 'Suite', value: 'Suite' },
  { label: 'Executive', value: 'Executive' },
  { label: 'Presidential', value: 'Presidential' },
  { label: 'Family', value: 'Family' },
  { label: 'Studio', value: 'Studio' },
  { label: 'Apartment', value: 'Apartment' },
  { label: 'Villa', value: 'Villa' },
];

const CURRENCIES = [
  { label: 'USD ($)', value: 'USD' },
  { label: 'EUR (€)', value: 'EUR' },
  { label: 'GBP (£)', value: 'GBP' },
  { label: 'BDT (৳)', value: 'BDT' },
  { label: 'INR (₹)', value: 'INR' },
  { label: 'AUD (A$)', value: 'AUD' },
  { label: 'CAD (C$)', value: 'CAD' },
  { label: 'JPY (¥)', value: 'JPY' },
  { label: 'CNY (¥)', value: 'CNY' },
  { label: 'SGD (S$)', value: 'SGD' },
];

const BED_TYPES = [
  { label: 'Single Bed', value: 'Single Bed' },
  { label: 'Double Bed', value: 'Double Bed' },
  { label: 'Queen Bed', value: 'Queen Bed' },
  { label: 'King Bed', value: 'King Bed' },
  { label: 'Twin Beds', value: 'Twin Beds' },
  { label: 'Bunk Bed', value: 'Bunk Bed' },
  { label: 'Sofa Bed', value: 'Sofa Bed' },
  { label: 'King + Sofa', value: 'King + Sofa' },
  { label: 'Queen + Single', value: 'Queen + Single' },
  { label: '2 King Beds', value: '2 King Beds' },
];

const AMENITIES_LIST = [
  'WiFi',
  'Air Conditioning',
  'TV',
  'Mini Bar',
  'Bathtub',
  'Walk-in Shower',
  'Balcony',
  'Garden View',
  'City View',
  'Ocean View',
  'Kitchenette',
  'Kitchen',
  'Living Room',
  'Dining Area',
  'Work Desk',
  'Coffee Machine',
  'Tea Maker',
  'Iron',
  'Hair Dryer',
  'Safe Box',
  'Slippers',
  'Bathrobe',
  'Toiletries',
  'Extra Pillows',
  'Soundproofing',
  'Blackout Curtains',
  'Smart TV',
  'Streaming Services',
];

// =============================================
// COMPONENT
// =============================================

interface AddRoomScreenProps {
  onSave?: (roomData: RoomFormData) => void;
  onCancel?: () => void;
  initialData?: Partial<RoomFormData>;
  hotelId?: string;
}

interface RoomFormData {
  roomName: string;
  roomNumber: string;
  description: string;
  roomType: string;
  pricePerNight: string;
  discountPrice: string;
  currency: string;
  maxAdults: string;
  maxChildren: string;
  maxGuests: string;
  roomSize: string;
  beds: string[];
  amenities: string[];
  totalRooms: string;
  cancellationAllowed: boolean;
  cancellationHours: string;
  refundable: boolean;
  images: string[];
}

const AddRoomScreen: React.FC<AddRoomScreenProps> = ({
  onSave,
  onCancel,
  initialData,
  hotelId,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [formData, setFormData] = useState<RoomFormData>({
    roomName: initialData?.roomName || '',
    roomNumber: initialData?.roomNumber || '',
    description: initialData?.description || '',
    roomType: initialData?.roomType || 'Standard',
    pricePerNight: initialData?.pricePerNight || '',
    discountPrice: initialData?.discountPrice || '',
    currency: initialData?.currency || 'USD',
    maxAdults: initialData?.maxAdults || '2',
    maxChildren: initialData?.maxChildren || '0',
    maxGuests: initialData?.maxGuests || '2',
    roomSize: initialData?.roomSize || '',
    beds: initialData?.beds || ['Queen Bed'],
    amenities: initialData?.amenities || [],
    totalRooms: initialData?.totalRooms || '1',
    cancellationAllowed: initialData?.cancellationAllowed ?? true,
    cancellationHours: initialData?.cancellationHours || '24',
    refundable: initialData?.refundable ?? true,
    images: initialData?.images || [],
  });

  const [selectedBeds, setSelectedBeds] = useState<string[]>(formData.beds);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(formData.amenities);
  const [showBedsPicker, setShowBedsPicker] = useState(false);
  const [showAmenitiesPicker, setShowAmenitiesPicker] = useState(false);
  const [showTypePicker, setShowTypePicker] = useState(false);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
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

  const handleInputChange = useCallback((field: keyof RoomFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const handleToggleBed = useCallback((bed: string) => {
    setSelectedBeds((prev) => {
      if (prev.includes(bed)) {
        return prev.filter((b) => b !== bed);
      } else {
        return [...prev, bed];
      }
    });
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

  const handleConfirmBeds = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      beds: selectedBeds,
    }));
    setShowBedsPicker(false);
  }, [selectedBeds]);

  const handleConfirmAmenities = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      amenities: selectedAmenities,
    }));
    setShowAmenitiesPicker(false);
  }, [selectedAmenities]);

  const pickImage = useCallback(async () => {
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
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, uri],
        }));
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

    if (!formData.roomName.trim()) {
      newErrors.roomName = 'Room name is required';
    }
    if (!formData.roomNumber.trim()) {
      newErrors.roomNumber = 'Room number is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.pricePerNight || parseFloat(formData.pricePerNight) <= 0) {
      newErrors.pricePerNight = 'Valid price per night is required';
    }
    if (formData.discountPrice && parseFloat(formData.discountPrice) >= parseFloat(formData.pricePerNight)) {
      newErrors.discountPrice = 'Discount price must be less than regular price';
    }
    if (!formData.maxGuests || parseInt(formData.maxGuests) <= 0) {
      newErrors.maxGuests = 'Max guests is required';
    }
    if (!formData.totalRooms || parseInt(formData.totalRooms) <= 0) {
      newErrors.totalRooms = 'Total rooms is required';
    }
    if (formData.beds.length === 0) {
      newErrors.beds = 'Select at least one bed type';
    }
    if (formData.cancellationAllowed && !formData.cancellationHours) {
      newErrors.cancellationHours = 'Cancellation hours is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all required fields correctly.');
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const roomData = {
        ...formData,
        pricePerNight: parseFloat(formData.pricePerNight),
        discountPrice: formData.discountPrice ? parseFloat(formData.discountPrice) : 0,
        maxAdults: parseInt(formData.maxAdults),
        maxChildren: parseInt(formData.maxChildren),
        maxGuests: parseInt(formData.maxGuests),
        totalRooms: parseInt(formData.totalRooms),
        cancellationHours: formData.cancellationAllowed ? parseInt(formData.cancellationHours) : 0,
        hotelId: hotelId || '',
      };

      onSave?.(roomData as any);
      Alert.alert('Success', 'Room added successfully!');
    } catch (error) {
      console.error('Error saving room:', error);
      Alert.alert('Error', 'Failed to save room. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, onSave, hotelId]);

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const renderSectionHeader = (title: string, subtitle?: string) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );

  const renderInputField = (
    field: keyof RoomFormData,
    label: string,
    placeholder: string,
    options?: {
      keyboardType?: 'default' | 'numeric' | 'decimal-pad' | 'phone-pad';
      multiline?: boolean;
      numberOfLines?: number;
      maxLength?: number;
    }
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          options?.multiline && styles.textArea,
          errors[field] && styles.inputError,
        ]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.placeholder}
        value={formData[field] as string}
        onChangeText={(text) => handleInputChange(field, text)}
        keyboardType={options?.keyboardType || 'default'}
        multiline={options?.multiline || false}
        numberOfLines={options?.numberOfLines || 1}
        maxLength={options?.maxLength}
      />
      {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
    </View>
  );

  const renderPickerField = (
    label: string,
    value: string,
    onPress: () => void,
    error?: string,
    displayValue?: string
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={[styles.pickerButton, error && styles.inputError]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={[styles.pickerButtonText, !value && styles.pickerPlaceholder]}>
          {displayValue || value || `Select ${label.toLowerCase()}`}
        </Text>
        <Ionicons name="chevron-down" size={20} color={COLORS.textLight} />
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  const renderImagesSection = () => (
    <View style={styles.imagesContainer}>
      {renderSectionHeader('Room Images', 'Add photos of the room')}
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
          onPress={pickImage}
          activeOpacity={0.7}
        >
          <Ionicons name="camera-outline" size={32} color={COLORS.primary} />
          <Text style={styles.imageAddText}>Add Photo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderBedsSection = () => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>Beds</Text>
      <TouchableOpacity
        style={[styles.pickerButton, errors.beds && styles.inputError]}
        onPress={() => setShowBedsPicker(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.pickerButtonText}>
          {formData.beds.length > 0
            ? `${formData.beds.length} bed type${formData.beds.length > 1 ? 's' : ''} selected`
            : 'Select bed types'}
        </Text>
        <Ionicons name="chevron-down" size={20} color={COLORS.textLight} />
      </TouchableOpacity>
      {formData.beds.length > 0 && (
        <View style={styles.selectedTags}>
          {formData.beds.map((bed) => (
            <View key={bed} style={styles.tagChip}>
              <Text style={styles.tagChipText}>{bed}</Text>
              <TouchableOpacity
                onPress={() => {
                  const newBeds = formData.beds.filter((b) => b !== bed);
                  setFormData((prev) => ({ ...prev, beds: newBeds }));
                  setSelectedBeds(newBeds);
                }}
              >
                <Ionicons name="close" size={14} color={COLORS.textLight} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
      {errors.beds && <Text style={styles.errorText}>{errors.beds}</Text>}
    </View>
  );

  const renderAmenitiesSection = () => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>Amenities</Text>
      <TouchableOpacity
        style={styles.pickerButton}
        onPress={() => setShowAmenitiesPicker(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.pickerButtonText}>
          {formData.amenities.length > 0
            ? `${formData.amenities.length} amenities selected`
            : 'Select amenities'}
        </Text>
        <Ionicons name="chevron-down" size={20} color={COLORS.textLight} />
      </TouchableOpacity>
      {formData.amenities.length > 0 && (
        <View style={styles.selectedTags}>
          {formData.amenities.map((amenity) => (
            <View key={amenity} style={styles.tagChip}>
              <Text style={styles.tagChipText}>{amenity}</Text>
              <TouchableOpacity
                onPress={() => {
                  const newAmenities = formData.amenities.filter((a) => a !== amenity);
                  setFormData((prev) => ({ ...prev, amenities: newAmenities }));
                  setSelectedAmenities(newAmenities);
                }}
              >
                <Ionicons name="close" size={14} color={COLORS.textLight} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  const renderCancellationSection = () => (
    <View style={styles.cancellationContainer}>
      {renderSectionHeader('Cancellation Policy')}
      
      <View style={styles.switchContainer}>
        <View style={styles.switchLabelContainer}>
          <Text style={styles.switchLabel}>Allow Cancellation</Text>
          <Text style={styles.switchSubLabel}>Guests can cancel their booking</Text>
        </View>
        <Switch
          value={formData.cancellationAllowed}
          onValueChange={(value) => handleInputChange('cancellationAllowed', value)}
          trackColor={{ false: COLORS.border, true: COLORS.primary }}
          thumbColor={COLORS.white}
        />
      </View>

      {formData.cancellationAllowed && (
        <>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Cancellation Hours</Text>
            <TextInput
              style={[styles.input, errors.cancellationHours && styles.inputError]}
              placeholder="e.g., 24"
              placeholderTextColor={COLORS.placeholder}
              value={formData.cancellationHours}
              onChangeText={(text) => handleInputChange('cancellationHours', text)}
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>Hours before check-in for free cancellation</Text>
            {errors.cancellationHours && <Text style={styles.errorText}>{errors.cancellationHours}</Text>}
          </View>

          <View style={styles.switchContainer}>
            <View style={styles.switchLabelContainer}>
              <Text style={styles.switchLabel}>Refundable</Text>
              <Text style={styles.switchSubLabel}>Full refund available</Text>
            </View>
            <Switch
              value={formData.refundable}
              onValueChange={(value) => handleInputChange('refundable', value)}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={COLORS.white}
            />
          </View>
        </>
      )}
    </View>
  );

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
          <Text style={styles.headerTitle}>Add Room</Text>
          <View style={styles.headerRight} />
        </View>

        <Animated.ScrollView
          style={[styles.scrollView, animatedStyle]}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Basic Information */}
          {renderSectionHeader('Basic Information', 'Enter room details')}

          {renderInputField('roomName', 'Room Name', 'e.g., Deluxe King Room')}
          {renderInputField('roomNumber', 'Room Number', 'e.g., 101, A-1', { keyboardType: 'default' })}
          {renderInputField('description', 'Description', 'Describe the room...', { 
            multiline: true, 
            numberOfLines: 4,
            maxLength: 500 
          })}
          <Text style={styles.characterCount}>
            {formData.description.length}/500
          </Text>

          {/* Room Type */}
          {renderPickerField(
            'Room Type',
            formData.roomType,
            () => setShowTypePicker(true)
          )}

          {/* Pricing */}
          {renderSectionHeader('Pricing', 'Set room rates')}

          <View style={styles.row}>
            <View style={[styles.halfInput, { marginRight: SPACING.sm }]}>
              {renderInputField('pricePerNight', 'Price per Night', '0.00', { keyboardType: 'decimal-pad' })}
            </View>
            <View style={[styles.halfInput, { marginLeft: SPACING.sm }]}>
              {renderInputField('discountPrice', 'Discount Price (Optional)', '0.00', { keyboardType: 'decimal-pad' })}
            </View>
          </View>

          {renderPickerField(
            'Currency',
            formData.currency,
            () => setShowCurrencyPicker(true),
            undefined,
            CURRENCIES.find(c => c.value === formData.currency)?.label
          )}

          {/* Capacity */}
          {renderSectionHeader('Capacity', 'Guest limits')}

          <View style={styles.row}>
            <View style={[styles.thirdInput, { marginRight: SPACING.xs }]}>
              {renderInputField('maxAdults', 'Max Adults', '2', { keyboardType: 'numeric' })}
            </View>
            <View style={[styles.thirdInput, { marginHorizontal: SPACING.xs }]}>
              {renderInputField('maxChildren', 'Max Children', '0', { keyboardType: 'numeric' })}
            </View>
            <View style={[styles.thirdInput, { marginLeft: SPACING.xs }]}>
              {renderInputField('maxGuests', 'Max Guests', '2', { keyboardType: 'numeric' })}
            </View>
          </View>

          {/* Room Details */}
          {renderSectionHeader('Room Details')}

          <View style={styles.row}>
            <View style={[styles.halfInput, { marginRight: SPACING.sm }]}>
              {renderInputField('roomSize', 'Room Size (sq ft)', 'e.g., 450', { keyboardType: 'numeric' })}
            </View>
            <View style={[styles.halfInput, { marginLeft: SPACING.sm }]}>
              {renderInputField('totalRooms', 'Total Rooms Available', '1', { keyboardType: 'numeric' })}
            </View>
          </View>

          {/* Beds */}
          {renderBedsSection()}

          {/* Amenities */}
          {renderAmenitiesSection()}

          {/* Images */}
          {renderImagesSection()}

          {/* Cancellation Policy */}
          {renderCancellationSection()}

          {/* Submit Buttons */}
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
                  <Text style={styles.submitButtonText}>Add Room</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomSpacing} />
        </Animated.ScrollView>

        {/* =============================================
            BEDS PICKER MODAL
            ============================================= */}
        {showBedsPicker && (
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowBedsPicker(false)}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.pickerModal}>
                <View style={styles.pickerModalHeader}>
                  <Text style={styles.pickerModalTitle}>Select Bed Types</Text>
                  <TouchableOpacity
                    onPress={() => setShowBedsPicker(false)}
                    style={styles.pickerModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
                  {BED_TYPES.map((bed) => {
                    const isSelected = selectedBeds.includes(bed.value);
                    return (
                      <TouchableOpacity
                        key={bed.value}
                        style={[
                          styles.pickerItem,
                          isSelected && styles.pickerItemSelected,
                        ]}
                        onPress={() => handleToggleBed(bed.value)}
                        activeOpacity={0.7}
                      >
                        <View style={styles.pickerItemLeft}>
                          <Ionicons
                            name={isSelected ? 'checkbox' : 'square-outline'}
                            size={22}
                            color={isSelected ? COLORS.primary : COLORS.textLight}
                          />
                          <Text
                            style={[
                              styles.pickerItemText,
                              isSelected && styles.pickerItemTextSelected,
                            ]}
                          >
                            {bed.label}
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
                  style={styles.pickerConfirmButton}
                  onPress={handleConfirmBeds}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={COLORS.primaryGradient}
                    style={styles.pickerConfirmGradient}
                  >
                    <Text style={styles.pickerConfirmText}>
                      Confirm ({selectedBeds.length} selected)
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </BlurView>
          </TouchableOpacity>
        )}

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
              <View style={styles.pickerModal}>
                <View style={styles.pickerModalHeader}>
                  <Text style={styles.pickerModalTitle}>Select Amenities</Text>
                  <TouchableOpacity
                    onPress={() => setShowAmenitiesPicker(false)}
                    style={styles.pickerModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <View style={styles.searchContainer}>
                  <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
                  <TextInput
                    style={styles.searchInput}
                    placeholder="Search amenities..."
                    placeholderTextColor={COLORS.placeholder}
                  />
                </View>

                <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
                  {AMENITIES_LIST.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity);
                    return (
                      <TouchableOpacity
                        key={amenity}
                        style={[
                          styles.pickerItem,
                          isSelected && styles.pickerItemSelected,
                        ]}
                        onPress={() => handleToggleAmenity(amenity)}
                        activeOpacity={0.7}
                      >
                        <View style={styles.pickerItemLeft}>
                          <Ionicons
                            name={isSelected ? 'checkbox' : 'square-outline'}
                            size={22}
                            color={isSelected ? COLORS.primary : COLORS.textLight}
                          />
                          <Text
                            style={[
                              styles.pickerItemText,
                              isSelected && styles.pickerItemTextSelected,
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
                  style={styles.pickerConfirmButton}
                  onPress={handleConfirmAmenities}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={COLORS.primaryGradient}
                    style={styles.pickerConfirmGradient}
                  >
                    <Text style={styles.pickerConfirmText}>
                      Confirm ({selectedAmenities.length} selected)
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </BlurView>
          </TouchableOpacity>
        )}

        {/* =============================================
            ROOM TYPE PICKER MODAL
            ============================================= */}
        {showTypePicker && (
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowTypePicker(false)}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.simplePickerModal}>
                <View style={styles.pickerModalHeader}>
                  <Text style={styles.pickerModalTitle}>Select Room Type</Text>
                  <TouchableOpacity
                    onPress={() => setShowTypePicker(false)}
                    style={styles.pickerModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
                  {ROOM_TYPES.map((type) => (
                    <TouchableOpacity
                      key={type.value}
                      style={[
                        styles.pickerItem,
                        formData.roomType === type.value && styles.pickerItemSelected,
                      ]}
                      onPress={() => {
                        handleInputChange('roomType', type.value);
                        setShowTypePicker(false);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          formData.roomType === type.value && styles.pickerItemTextSelected,
                        ]}
                      >
                        {type.label}
                      </Text>
                      {formData.roomType === type.value && (
                        <Ionicons name="checkmark-circle" size={22} color={COLORS.success} />
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </BlurView>
          </TouchableOpacity>
        )}

        {/* =============================================
            CURRENCY PICKER MODAL
            ============================================= */}
        {showCurrencyPicker && (
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowCurrencyPicker(false)}
          >
            <BlurView intensity={20} style={styles.modalBlur}>
              <View style={styles.simplePickerModal}>
                <View style={styles.pickerModalHeader}>
                  <Text style={styles.pickerModalTitle}>Select Currency</Text>
                  <TouchableOpacity
                    onPress={() => setShowCurrencyPicker(false)}
                    style={styles.pickerModalClose}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.pickerList} showsVerticalScrollIndicator={false}>
                  {CURRENCIES.map((currency) => (
                    <TouchableOpacity
                      key={currency.value}
                      style={[
                        styles.pickerItem,
                        formData.currency === currency.value && styles.pickerItemSelected,
                      ]}
                      onPress={() => {
                        handleInputChange('currency', currency.value);
                        setShowCurrencyPicker(false);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          formData.currency === currency.value && styles.pickerItemTextSelected,
                        ]}
                      >
                        {currency.label}
                      </Text>
                      {formData.currency === currency.value && (
                        <Ionicons name="checkmark-circle" size={22} color={COLORS.success} />
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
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
  // SECTIONS
  // =============================================

  sectionHeader: {
    marginBottom: SPACING.lg,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  sectionSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  // =============================================
  // INPUTS
  // =============================================

  inputContainer: {
    marginBottom: SPACING.lg,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontSize: 15,
    color: COLORS.textPrimary,
  },

  textArea: {
    minHeight: 100,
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

  helperText: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },

  characterCount: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: -4,
    marginBottom: SPACING.sm,
    textAlign: 'right',
  },

  // =============================================
  // ROW LAYOUTS
  // =============================================

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  halfInput: {
    flex: 1,
  },

  thirdInput: {
    flex: 1,
  },

  // =============================================
  // PICKER BUTTON
  // =============================================

  pickerButton: {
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

  pickerButtonText: {
    fontSize: 15,
    color: COLORS.textPrimary,
  },

  pickerPlaceholder: {
    color: COLORS.placeholder,
  },

  // =============================================
  // TAGS
  // =============================================

  selectedTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },

  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '15',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
    gap: 4,
  },

  tagChipText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
  },

  // =============================================
  // IMAGES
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
  // SWITCH
  // =============================================

  cancellationContainer: {
    marginBottom: SPACING['2xl'],
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  switchLabelContainer: {
    flex: 1,
    marginRight: SPACING.md,
  },

  switchLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  switchSubLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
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
  // MODAL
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

  pickerModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
    maxHeight: height * 0.85,
  },

  simplePickerModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    paddingBottom: Platform.OS === 'ios' ? SPACING['4xl'] : SPACING['2xl'],
    maxHeight: height * 0.6,
  },

  pickerModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  pickerModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  pickerModalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pickerList: {
    maxHeight: height * 0.5,
  },

  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  pickerItemSelected: {
    backgroundColor: COLORS.primary + '05',
  },

  pickerItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },

  pickerItemText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },

  pickerItemTextSelected: {
    color: COLORS.primary,
    fontWeight: '500',
  },

  pickerConfirmButton: {
    marginTop: SPACING.lg,
    borderRadius: 14,
    overflow: 'hidden',
  },

  pickerConfirmGradient: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },

  pickerConfirmText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  // =============================================
  // SEARCH
  // =============================================

  searchContainer: {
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

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
});

export default AddRoomScreen;