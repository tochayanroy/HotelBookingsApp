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

const USERS_DATA = [
  {
    id: 'u1',
    name: 'John Admin',
    email: 'john.admin@email.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: 'admin',
    status: 'active',
    joinDate: '2024-01-15',
    lastActive: '2024-11-20',
    hotelCount: 2,
    bookings: 12,
    totalSpent: 3588,
    hotels: ['Grand Plaza Hotel', 'Mountain Lodge'],
  },
  {
    id: 'u2',
    name: 'Sarah Admin',
    email: 'sarah.admin@email.com',
    phone: '+1 (555) 987-6543',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    role: 'admin',
    status: 'active',
    joinDate: '2024-02-20',
    lastActive: '2024-11-19',
    hotelCount: 2,
    bookings: 21,
    totalSpent: 6885,
    hotels: ['Ocean View Resort', 'Sunset Paradise Resort'],
  },
  {
    id: 'u3',
    name: 'Mike Admin',
    email: 'mike.admin@email.com',
    phone: '+1 (555) 456-7890',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    role: 'admin',
    status: 'blocked',
    joinDate: '2024-03-10',
    lastActive: '2024-11-15',
    hotelCount: 2,
    bookings: 14,
    totalSpent: 3186,
    hotels: ['City Central Hotel', 'Royal Garden Hotel'],
  },
  {
    id: 'u4',
    name: 'Lisa Admin',
    email: 'lisa.admin@email.com',
    phone: '+1 (555) 234-5678',
    avatar: 'https://randomuser.me/api/portraits/women/46.jpg',
    role: 'admin',
    status: 'active',
    joinDate: '2024-04-05',
    lastActive: '2024-11-18',
    hotelCount: 1,
    bookings: 20,
    totalSpent: 11980,
    hotels: ['Beach Paradise Resort'],
  },
  {
    id: 'u5',
    name: 'David Admin',
    email: 'david.admin@email.com',
    phone: '+1 (555) 876-5432',
    avatar: 'https://randomuser.me/api/portraits/men/47.jpg',
    role: 'admin',
    status: 'inactive',
    joinDate: '2024-05-12',
    lastActive: '2024-11-03',
    hotelCount: 1,
    bookings: 3,
    totalSpent: 747,
    hotels: ['Historic Downtown Inn'],
  },
  {
    id: 'u6',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    role: 'user',
    status: 'active',
    joinDate: '2024-06-15',
    lastActive: '2024-11-20',
    hotelCount: 0,
    bookings: 12,
    totalSpent: 3588,
    hotels: [],
  },
  {
    id: 'u7',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 987-6543',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    role: 'user',
    status: 'active',
    joinDate: '2024-07-20',
    lastActive: '2024-11-18',
    hotelCount: 0,
    bookings: 8,
    totalSpent: 2392,
    hotels: [],
  },
  {
    id: 'u8',
    name: 'Michael Chen',
    email: 'michael.c@email.com',
    phone: '+1 (555) 456-7890',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    role: 'user',
    status: 'blocked',
    joinDate: '2024-08-10',
    lastActive: '2024-11-10',
    hotelCount: 0,
    bookings: 5,
    totalSpent: 1945,
    hotels: [],
  },
  {
    id: 'u9',
    name: 'Emily Williams',
    email: 'emily.w@email.com',
    phone: '+1 (555) 234-5678',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    role: 'user',
    status: 'active',
    joinDate: '2024-09-05',
    lastActive: '2024-11-16',
    hotelCount: 0,
    bookings: 6,
    totalSpent: 2094,
    hotels: [],
  },
  {
    id: 'u10',
    name: 'David Brown',
    email: 'david.b@email.com',
    phone: '+1 (555) 876-5432',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    role: 'user',
    status: 'inactive',
    joinDate: '2024-10-12',
    lastActive: '2024-11-05',
    hotelCount: 0,
    bookings: 4,
    totalSpent: 796,
    hotels: [],
  },
  {
    id: 'u11',
    name: 'Lisa Garcia',
    email: 'lisa.g@email.com',
    phone: '+1 (555) 345-6789',
    avatar: 'https://randomuser.me/api/portraits/women/6.jpg',
    role: 'user',
    status: 'active',
    joinDate: '2024-11-01',
    lastActive: '2024-11-19',
    hotelCount: 0,
    bookings: 10,
    totalSpent: 2390,
    hotels: [],
  },
  {
    id: 'u12',
    name: 'James Wilson',
    email: 'james.w@email.com',
    phone: '+1 (555) 654-3210',
    avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
    role: 'user',
    status: 'active',
    joinDate: '2024-11-08',
    lastActive: '2024-11-17',
    hotelCount: 0,
    bookings: 7,
    totalSpent: 4193,
    hotels: [],
  },
];

// =============================================
// COMPONENT
// =============================================

interface SuperAdminUsersListScreenProps {
  navigation?: any;
  onUserPress?: (userId: string) => void;
}

const SuperAdminUsersListScreen: React.FC<SuperAdminUsersListScreenProps> = ({
  navigation,
  onUserPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [users, setUsers] = useState(USERS_DATA);
  const [filteredUsers, setFilteredUsers] = useState(USERS_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [actionModalVisible, setActionModalVisible] = useState(false);
  const [actionType, setActionType] = useState<'role' | 'block' | 'unblock' | 'delete' | null>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);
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
    applyFilters(text, selectedFilter, selectedRole);
  }, [selectedFilter, selectedRole]);

  const handleFilterChange = useCallback((filter: string) => {
    setSelectedFilter(filter);
    applyFilters(searchQuery, filter, selectedRole);
  }, [searchQuery, selectedRole]);

  const handleRoleFilter = useCallback((role: string) => {
    setSelectedRole(role);
    applyFilters(searchQuery, selectedFilter, role);
  }, [searchQuery, selectedFilter]);

  const applyFilters = useCallback((search: string, filter: string, role: string) => {
    let filtered = users;

    // Search filter
    if (search.trim()) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search)
      );
    }

    // Status filter
    if (filter !== 'all') {
      filtered = filtered.filter(user => user.status === filter);
    }

    // Role filter
    if (role !== 'all') {
      filtered = filtered.filter(user => user.role === role);
    }

    setFilteredUsers(filtered);
  }, [users]);

  const getFilterCounts = useCallback(() => {
    return {
      all: users.length,
      active: users.filter(u => u.status === 'active').length,
      inactive: users.filter(u => u.status === 'inactive').length,
      blocked: users.filter(u => u.status === 'blocked').length,
    };
  }, [users]);

  const getRoleCounts = useCallback(() => {
    return {
      all: users.length,
      admin: users.filter(u => u.role === 'admin').length,
      user: users.filter(u => u.role === 'user').length,
    };
  }, [users]);

  const handleUserAction = useCallback((userId: string, action: 'role' | 'block' | 'unblock' | 'delete') => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setSelectedUserId(userId);
      setSelectedUser(user);
      setActionType(action);
      setActionModalVisible(true);
    }
  }, [users]);

  const confirmAction = useCallback(async () => {
    if (!selectedUserId || !actionType) return;

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setUsers(prev => prev.map(user => {
        if (user.id === selectedUserId) {
          if (actionType === 'role') {
            const newRole = user.role === 'admin' ? 'user' : 'admin';
            return { ...user, role: newRole };
          } else if (actionType === 'block') {
            return { ...user, status: 'blocked' };
          } else if (actionType === 'unblock') {
            return { ...user, status: 'active' };
          } else if (actionType === 'delete') {
            return null;
          }
        }
        return user;
      }).filter(Boolean) as typeof users);

      setFilteredUsers(prev => prev.map(user => {
        if (user.id === selectedUserId) {
          if (actionType === 'role') {
            const newRole = user.role === 'admin' ? 'user' : 'admin';
            return { ...user, role: newRole };
          } else if (actionType === 'block') {
            return { ...user, status: 'blocked' };
          } else if (actionType === 'unblock') {
            return { ...user, status: 'active' };
          } else if (actionType === 'delete') {
            return null;
          }
        }
        return user;
      }).filter(Boolean) as typeof users);

      setActionModalVisible(false);
      setSelectedUserId(null);
      setSelectedUser(null);
      setActionType(null);

      Alert.alert(
        'Success',
        actionType === 'role' ? 'User role changed successfully!' :
        actionType === 'block' ? 'User blocked successfully!' :
        actionType === 'unblock' ? 'User unblocked successfully!' :
        'User deleted successfully!'
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to perform action. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedUserId, actionType]);

  const handleUserPress = useCallback((user: any) => {
    setSelectedUser(user);
    setShowUserDetail(true);
    onUserPress?.(user.id);
  }, [onUserPress]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return COLORS.success;
      case 'inactive': return COLORS.warning;
      case 'blocked': return COLORS.error;
      default: return COLORS.textLight;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return 'checkmark-circle';
      case 'inactive': return 'time-outline';
      case 'blocked': return 'ban-outline';
      default: return 'help-circle-outline';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getRoleColor = (role: string) => {
    return role === 'admin' ? COLORS.primary : COLORS.info;
  };

  const getRoleIcon = (role: string) => {
    return role === 'admin' ? 'shield' : 'person';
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

  const renderRoleFilterButton = (label: string, value: string, count: number) => {
    const isSelected = selectedRole === value;
    const roleColor = value === 'all' ? COLORS.primary : getRoleColor(value);
    
    return (
      <TouchableOpacity
        style={[
          styles.roleFilterButton,
          isSelected && styles.roleFilterButtonSelected,
        ]}
        onPress={() => handleRoleFilter(value)}
        activeOpacity={0.7}
      >
        <Ionicons 
          name={value === 'all' ? 'people' : value === 'admin' ? 'shield' : 'person'} 
          size={14} 
          color={isSelected ? COLORS.white : roleColor} 
        />
        <Text style={[styles.roleFilterText, isSelected && styles.roleFilterTextSelected]}>
          {label}
        </Text>
        <View style={[styles.roleFilterCount, isSelected && styles.roleFilterCountSelected]}>
          <Text style={[styles.roleFilterCountText, isSelected && styles.roleFilterCountTextSelected]}>
            {count}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderUserItem = ({ item }: { item: typeof USERS_DATA[0] }) => {
    const statusColor = getStatusColor(item.status);
    const roleColor = getRoleColor(item.role);
    const isBlocked = item.status === 'blocked';
    
    return (
      <Animated.View
        entering={FadeInDown.springify().damping(15)}
        style={[styles.userCard, isBlocked && styles.userCardBlocked]}
      >
        <TouchableOpacity
          style={styles.userCardTouchable}
          onPress={() => handleUserPress(item)}
          activeOpacity={0.9}
        >
          <View style={styles.userCardHeader}>
            <Image source={{ uri: item.avatar }} style={styles.userAvatar} />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
              <View style={styles.userMeta}>
                <View style={[styles.userRoleBadge, { backgroundColor: roleColor + '15' }]}>
                  <Ionicons name={getRoleIcon(item.role)} size={12} color={roleColor} />
                  <Text style={[styles.userRoleText, { color: roleColor }]}>
                    {item.role.charAt(0).toUpperCase() + item.role.slice(1)}
                  </Text>
                </View>
                <View style={[styles.userStatusBadge, { backgroundColor: statusColor + '15' }]}>
                  <Ionicons name={getStatusIcon(item.status)} size={12} color={statusColor} />
                  <Text style={[styles.userStatusText, { color: statusColor }]}>
                    {getStatusLabel(item.status)}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.userActions}>
              {item.role === 'admin' ? (
                <TouchableOpacity
                  style={[styles.actionButton, styles.actionRole]}
                  onPress={() => handleUserAction(item.id, 'role')}
                  activeOpacity={0.7}
                >
                  <Ionicons name="swap-vertical" size={16} color={COLORS.primary} />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.actionButton, styles.actionRole]}
                  onPress={() => handleUserAction(item.id, 'role')}
                  activeOpacity={0.7}
                >
                  <Ionicons name="swap-vertical" size={16} color={COLORS.info} />
                </TouchableOpacity>
              )}
              {isBlocked ? (
                <TouchableOpacity
                  style={[styles.actionButton, styles.actionUnblock]}
                  onPress={() => handleUserAction(item.id, 'unblock')}
                  activeOpacity={0.7}
                >
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.actionButton, styles.actionBlock]}
                  onPress={() => handleUserAction(item.id, 'block')}
                  activeOpacity={0.7}
                >
                  <Ionicons name="ban-outline" size={20} color={COLORS.warning} />
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.actionButton, styles.actionDelete]}
                onPress={() => handleUserAction(item.id, 'delete')}
                activeOpacity={0.7}
              >
                <Ionicons name="trash-outline" size={18} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.userStats}>
            <View style={styles.userStat}>
              <Ionicons name="calendar-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.userStatLabel}>Joined</Text>
              <Text style={styles.userStatValue}>{item.joinDate}</Text>
            </View>
            <View style={styles.userStatDivider} />
            <View style={styles.userStat}>
              <Ionicons name="book-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.userStatLabel}>Bookings</Text>
              <Text style={styles.userStatValue}>{item.bookings}</Text>
            </View>
            <View style={styles.userStatDivider} />
            <View style={styles.userStat}>
              <Ionicons name="cash-outline" size={14} color={COLORS.textLight} />
              <Text style={styles.userStatLabel}>Spent</Text>
              <Text style={styles.userStatValue}>${item.totalSpent}</Text>
            </View>
          </View>

          {item.role === 'admin' && item.hotelCount > 0 && (
            <View style={styles.userHotels}>
              <Ionicons name="business-outline" size={14} color={COLORS.primary} />
              <Text style={styles.userHotelsText}>
                {item.hotelCount} hotel{item.hotelCount > 1 ? 's' : ''}: {item.hotels.join(', ')}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderUserDetailModal = () => {
    if (!selectedUser) return null;
    
    return (
      <Modal
        visible={showUserDetail}
        transparent
        animationType="slide"
        onRequestClose={() => setShowUserDetail(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowUserDetail(false)}
        >
          <BlurView intensity={30} style={styles.modalBlur}>
            <View style={styles.userDetailModal}>
              <View style={styles.userDetailHeader}>
                <Image source={{ uri: selectedUser.avatar }} style={styles.userDetailAvatar} />
                <View style={styles.userDetailInfo}>
                  <Text style={styles.userDetailName}>{selectedUser.name}</Text>
                  <Text style={styles.userDetailEmail}>{selectedUser.email}</Text>
                  <View style={styles.userDetailMeta}>
                    <View style={[styles.userDetailRole, { backgroundColor: getRoleColor(selectedUser.role) + '15' }]}>
                      <Ionicons name={getRoleIcon(selectedUser.role)} size={14} color={getRoleColor(selectedUser.role)} />
                      <Text style={[styles.userDetailRoleText, { color: getRoleColor(selectedUser.role) }]}>
                        {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}
                      </Text>
                    </View>
                    <View style={[styles.userDetailStatus, { backgroundColor: getStatusColor(selectedUser.status) + '15' }]}>
                      <Ionicons name={getStatusIcon(selectedUser.status)} size={14} color={getStatusColor(selectedUser.status)} />
                      <Text style={[styles.userDetailStatusText, { color: getStatusColor(selectedUser.status) }]}>
                        {getStatusLabel(selectedUser.status)}
                      </Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.userDetailClose}
                  onPress={() => setShowUserDetail(false)}
                >
                  <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>

              <View style={styles.userDetailStats}>
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>{selectedUser.bookings}</Text>
                  <Text style={styles.userDetailStatLabel}>Bookings</Text>
                </View>
                <View style={styles.userDetailStatDivider} />
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>${selectedUser.totalSpent}</Text>
                  <Text style={styles.userDetailStatLabel}>Total Spent</Text>
                </View>
                <View style={styles.userDetailStatDivider} />
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>{selectedUser.joinDate}</Text>
                  <Text style={styles.userDetailStatLabel}>Joined</Text>
                </View>
                <View style={styles.userDetailStatDivider} />
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>{selectedUser.lastActive}</Text>
                  <Text style={styles.userDetailStatLabel}>Last Active</Text>
                </View>
              </View>

              {selectedUser.role === 'admin' && selectedUser.hotelCount > 0 && (
                <>
                  <Text style={styles.userDetailSectionTitle}>Managed Hotels</Text>
                  {selectedUser.hotels.map((hotel: string, index: number) => (
                    <View key={index} style={styles.userDetailHotel}>
                      <Ionicons name="business-outline" size={16} color={COLORS.primary} />
                      <Text style={styles.userDetailHotelText}>{hotel}</Text>
                    </View>
                  ))}
                </>
              )}

              <View style={styles.userDetailActions}>
                <TouchableOpacity
                  style={[styles.userDetailAction, styles.userDetailActionRole]}
                  onPress={() => {
                    setShowUserDetail(false);
                    handleUserAction(selectedUser.id, 'role');
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons name="swap-vertical" size={20} color={COLORS.primary} />
                  <Text style={styles.userDetailActionText}>
                    Change to {selectedUser.role === 'admin' ? 'User' : 'Admin'}
                  </Text>
                </TouchableOpacity>
                {selectedUser.status === 'blocked' ? (
                  <TouchableOpacity
                    style={[styles.userDetailAction, styles.userDetailActionUnblock]}
                    onPress={() => {
                      setShowUserDetail(false);
                      handleUserAction(selectedUser.id, 'unblock');
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                    <Text style={[styles.userDetailActionText, { color: COLORS.success }]}>
                      Unblock User
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.userDetailAction, styles.userDetailActionBlock]}
                    onPress={() => {
                      setShowUserDetail(false);
                      handleUserAction(selectedUser.id, 'block');
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="ban-outline" size={20} color={COLORS.warning} />
                    <Text style={[styles.userDetailActionText, { color: COLORS.warning }]}>
                      Block User
                    </Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={[styles.userDetailAction, styles.userDetailActionDelete]}
                  onPress={() => {
                    setShowUserDetail(false);
                    handleUserAction(selectedUser.id, 'delete');
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                  <Text style={[styles.userDetailActionText, { color: COLORS.error }]}>
                    Delete User
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </BlurView>
        </TouchableOpacity>
      </Modal>
    );
  };

  // =============================================
  // RENDER
  // =============================================

  const statusCounts = getFilterCounts();
  const roleCounts = getRoleCounts();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Users Management</Text>
          <Text style={styles.headerSubtitle}>Super Admin</Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search users, admins..."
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

        {/* Role Filters */}
        <View style={styles.roleFiltersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderRoleFilterButton('All', 'all', roleCounts.all)}
            {renderRoleFilterButton('Admins', 'admin', roleCounts.admin)}
            {renderRoleFilterButton('Users', 'user', roleCounts.user)}
          </ScrollView>
        </View>

        {/* Status Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderFilterButton('All', 'all', statusCounts.all)}
            {renderFilterButton('Active', 'active', statusCounts.active)}
            {renderFilterButton('Inactive', 'inactive', statusCounts.inactive)}
            {renderFilterButton('Blocked', 'blocked', statusCounts.blocked)}
          </ScrollView>
        </View>

        {/* User List */}
        <FlatList
          data={filteredUsers}
          renderItem={renderUserItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyStateTitle}>No Users Found</Text>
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
                    name={actionType === 'role' ? 'swap-vertical' : 
                          actionType === 'block' ? 'ban-outline' :
                          actionType === 'unblock' ? 'checkmark-circle' : 
                          'alert-circle'}
                    size={48}
                    color={actionType === 'role' ? COLORS.primary :
                           actionType === 'block' ? COLORS.warning :
                           actionType === 'unblock' ? COLORS.success : 
                           COLORS.error}
                  />
                </View>
                <Text style={styles.actionModalTitle}>
                  {actionType === 'role' ? `Change to ${selectedUser?.role === 'admin' ? 'User' : 'Admin'}` :
                   actionType === 'block' ? 'Block User' :
                   actionType === 'unblock' ? 'Unblock User' :
                   'Delete User'}
                </Text>
                <Text style={styles.actionModalDescription}>
                  {actionType === 'role' ? `Are you sure you want to change ${selectedUser?.name}'s role from ${selectedUser?.role} to ${selectedUser?.role === 'admin' ? 'user' : 'admin'}?` :
                   actionType === 'block' ? `Are you sure you want to block ${selectedUser?.name}? They will not be able to access the app.` :
                   actionType === 'unblock' ? `Are you sure you want to unblock ${selectedUser?.name}? They will regain access to the app.` :
                   `Are you sure you want to delete ${selectedUser?.name}? This action cannot be undone.`}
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
                        actionType === 'role' && styles.actionModalConfirmRole,
                        actionType === 'block' && styles.actionModalConfirmBlock,
                        actionType === 'unblock' && styles.actionModalConfirmUnblock,
                        actionType === 'delete' && styles.actionModalConfirmDelete,
                      ]}
                      onPress={confirmAction}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.actionModalConfirmText}>
                        {actionType === 'role' ? 'Change Role' :
                         actionType === 'block' ? 'Block' :
                         actionType === 'unblock' ? 'Unblock' :
                         'Delete'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </BlurView>
          </TouchableOpacity>
        </Modal>

        {/* User Detail Modal */}
        {renderUserDetailModal()}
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
  // ROLE FILTERS
  // =============================================

  roleFiltersContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.sm,
  },

  roleFilterButton: {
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

  roleFilterButtonSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  roleFilterText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  roleFilterTextSelected: {
    color: COLORS.white,
  },

  roleFilterCount: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
    minWidth: 18,
    alignItems: 'center',
  },

  roleFilterCountSelected: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  roleFilterCountText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  roleFilterCountTextSelected: {
    color: COLORS.white,
  },

  // =============================================
  // STATUS FILTERS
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
  // USER CARD
  // =============================================

  listContainer: {
    paddingHorizontal: SPACING['2xl'],
    paddingBottom: SPACING['4xl'],
  },

  userCard: {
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

  userCardBlocked: {
    opacity: 0.7,
    borderColor: COLORS.error + '40',
  },

  userCardTouchable: {
    flex: 1,
    padding: SPACING.md,
  },

  userCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    resizeMode: 'cover',
  },

  userInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  userEmail: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 1,
  },

  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: 4,
  },

  userRoleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 3,
  },

  userRoleText: {
    fontSize: 10,
    fontWeight: '600',
  },

  userStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 3,
  },

  userStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },

  userActions: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },

  actionButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionRole: {
    backgroundColor: COLORS.primary + '10',
  },

  actionBlock: {
    backgroundColor: COLORS.warning + '10',
  },

  actionUnblock: {
    backgroundColor: COLORS.success + '10',
  },

  actionDelete: {
    backgroundColor: COLORS.error + '10',
  },

  userStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  userStat: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },

  userStatLabel: {
    fontSize: 10,
    color: COLORS.textLight,
  },

  userStatValue: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  userStatDivider: {
    width: 1,
    height: 24,
    backgroundColor: COLORS.border,
  },

  userHotels: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.background,
    padding: SPACING.xs,
    borderRadius: 8,
    marginTop: 4,
  },

  userHotelsText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    flex: 1,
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

  actionModalConfirmRole: {
    backgroundColor: COLORS.primary,
  },

  actionModalConfirmBlock: {
    backgroundColor: COLORS.warning,
  },

  actionModalConfirmUnblock: {
    backgroundColor: COLORS.success,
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

  // =============================================
  // USER DETAIL MODAL
  // =============================================

  userDetailModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    maxHeight: height * 0.85,
  },

  userDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  userDetailAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: 'cover',
  },

  userDetailInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  userDetailName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  userDetailEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  userDetailMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: 4,
  },

  userDetailRole: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 3,
  },

  userDetailRoleText: {
    fontSize: 11,
    fontWeight: '600',
  },

  userDetailStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 3,
  },

  userDetailStatusText: {
    fontSize: 11,
    fontWeight: '600',
  },

  userDetailClose: {
    padding: 4,
  },

  userDetailStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },

  userDetailStat: {
    flex: 1,
    alignItems: 'center',
  },

  userDetailStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  userDetailStatLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
  },

  userDetailStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },

  userDetailSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  userDetailHotel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.background,
    padding: SPACING.sm,
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },

  userDetailHotelText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  userDetailActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },

  userDetailAction: {
    flex: 1,
    minWidth: (width - 64 - SPACING.sm * 2) / 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: SPACING.md,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  userDetailActionRole: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '05',
  },

  userDetailActionBlock: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warning + '05',
  },

  userDetailActionUnblock: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.success + '05',
  },

  userDetailActionDelete: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.error + '05',
  },

  userDetailActionText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
});

export default SuperAdminUsersListScreen;